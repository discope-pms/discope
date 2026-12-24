<?php
/*
    This file is part of the Discope property management software <https://github.com/discope-pms/discope>
    Some Rights Reserved, Discope PMS, 2020-2026
    Original author(s): Yesbabylon SRL
    Licensed under GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use equal\http\HttpRequest;
use sale\booking\channelmanager\Property;

[$params, $providers] = eQual::announce([
    'description'   => "Check whether Cubilis accepts the stored credentials for a property by requesting its accommodation list.",
    'params'        => [
        'property_id' => [
            'type'              => 'many2one',
            'foreign_object'    => 'sale\booking\channelmanager\Property',
            'description'       => "Identifier of the property in Discope.",
            'required'          => true
        ]
    ],
    'access'        => [
        'visibility'    => 'protected',
        'groups'        => ['admins']
    ],
    'response'      => [
        'content-type'  => 'application/json',
        'charset'       => 'utf-8'
    ],
    'providers'     => ['context']
]);

/**
 * @var \equal\php\Context $context
 */
['context' => $context] = $providers;

$property = Property::id($params['property_id'])->read(['username', 'password', 'api_id'])->first();

if(!$property) {
    throw new Exception('unknown_property', EQ_ERROR_UNKNOWN_OBJECT);
}

if(strlen((string) $property['username']) === 0 || strlen((string) $property['password']) === 0 || !$property['api_id']) {
    throw new Exception('missing_cubilis_credentials', EQ_ERROR_INVALID_CONFIG);
}

$username = htmlspecialchars($property['username'], ENT_XML1 | ENT_QUOTES, 'UTF-8');
$password = htmlspecialchars($property['password'], ENT_XML1 | ENT_QUOTES, 'UTF-8');
$api_id = (int) $property['api_id'];

$xml = <<<XML
<OTA_HotelRoomListRQ xmlns="http://www.opentravel.org/OTA/2003/05" Version="2.0">
    <POS>
        <Source>
            <RequestorID Type="1" ID="{$username}" MessagePassword="{$password}" />
        </Source>
        <Source>
            <RequestorID Type="2" ID="{$api_id}" />
        </Source>
    </POS>
</OTA_HotelRoomListRQ>
XML;

$request = new HttpRequest('POST https://cubilis.eu/plugins/PMS_ota/accommodations.aspx');
$request->header('Content-Type', 'text/xml');

try {
    $response = $request->setBody($xml, true)->send();
}
catch(Exception $e) {
    throw new Exception('cubilis_unreachable', EQ_ERROR_UNKNOWN);
}

if($response->getStatusCode() !== 200) {
    throw new Exception('cubilis_http_error', EQ_ERROR_UNKNOWN);
}

$envelope = $response->body();
if(($envelope['name'] ?? null) !== 'OTA_HotelRoomListRS') {
    throw new Exception('invalid_cubilis_response', EQ_ERROR_UNKNOWN);
}

$response_nodes = array_column($envelope['children'], null, 'name');
if(isset($response_nodes['Errors'])) {
    foreach($response_nodes['Errors']['children'] as $error) {
        if(in_array($error['attributes']['Code'] ?? null, ['509', '607'], true)) {
            throw new Exception('cubilis_authentication_failed', EQ_ERROR_INVALID_CONFIG);
        }
    }
    throw new Exception('cubilis_request_rejected', EQ_ERROR_UNKNOWN);
}

if(!isset($response_nodes['Success'])) {
    throw new Exception('invalid_cubilis_response', EQ_ERROR_UNKNOWN);
}

$context
    ->httpResponse()
    ->status(200)
    ->body(['connected' => true])
    ->send();
