<?php
/*
    This file is part of the Discope property management software.
    Author: Yesbabylon SRL, 2020-2026
    License: GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use communication\Template;
use core\Mail;
use discope\setting\Setting;
use equal\email\EmailMessage;
use sale\booking\Booking;
use sale\booking\GuestList;

[$params, $providers] = eQual::announce([
    'description'   => 'Invite the customer to complete the guests list.',
    'help'          => 'If the guests list does not exist, it will be created.',
    'params'        => [
        'id' => [
            'type'              => 'many2one',
            'foreign_object'    => 'sale\booking\Booking',
            'description'       => 'Identifier of the targeted booking.',
            'required'          => true
        ],
        'email' => [
            'type'              => 'string',
            'usage'             => 'email',
            'description'       => "(optional) The email address to which the invitation will be sent.",
            'help'              => "The email address must match one of the booking contact addresses."
        ],
        'title' => [
            'type'              => 'string',
            'description'       => 'Title of the message.'
        ],
        'message' => [
            'type'              => 'string',
            'usage'             => 'text/html',
            'description'       => 'Body of the message.'
        ],
        'lang' => [
            'type'              => 'string',
            'description'       => 'Language of the reminder which is defined by the responsible.',
            // #memo - lang impact the template selection and is set to DEFAULT_LANG if not provided and no lang is set on customer
            // 'default'           => constant('DEFAULT_LANG')
        ],
        'schedule_reminder' => [
            'type'              => 'boolean',
            'description'       => 'Schedule a reminder that will ask again to complete the guest list if the customer forgot to do it.',
            'default'           => false
        ]
    ],
    'access'        => [
        'visibility'    => 'protected'
    ],
    'response'      => [
        'content-type'  => 'application/json',
        'charset'       => 'utf-8',
        'accept-origin' => '*'
    ],
    'constants'     => ['BACKEND_URL', 'DEFAULT_LANG'],
    'providers'     => ['context' , 'cron']
]);

/**
 * @var \equal\php\Context      $context
 * @var \equal\cron\Scheduler   $cron
 */
['context' => $context, 'cron' => $cron] = $providers;

if(!Setting::get_value('sale', 'features', 'booking.guestlist', false)) {
    $context->httpResponse()->status(204)->send();
    return;
}

/**
 * Methods
 */

$getBookingContactByEmail = function($contacts, $email) {
    foreach($contacts as $contact) {
        if(strtolower($contact['email']) === $email) {
            return $contact;
        }
    }

    return null;
};

$getBookingContact = function($contacts) {
    $contact = null;
    foreach($contacts as $c) {
        if(strlen($c['email'] ?? '') <= 0) {
            continue;
        }

        if(in_array($c['type'], ['guest_list', 'booking']) || is_null($contact)) {
            $contact = $c;
            if($c['type'] === 'guest_list') {
                break;
            }
        }
    }

    return $contact;
};

$getTemplatePartValueByName = function($parts, $part_name) {
    foreach($parts as $part) {
        if($part['name'] === $part_name) {
            return $part['value'];
        }
    }
    return '';
};

/**
 * Action
 */

$booking = Booking::id($params['id'])
    ->read([
        'name',
        'date_from',
        'guest_list_id' => [
            'status'
        ],
        'customer_id' => [
            'partner_identity_id' => ['lang_id' => ['code']]
        ],
        'contacts_ids' => [
            'type',
            'email'
        ],
        'center_id' => [
            'name'
        ]
    ])
    ->first(true);

if(!$booking) {
    throw new Exception('unknown_booking', EQ_ERROR_UNKNOWN_OBJECT);
}

$guest_list = $booking['guest_list_id'];
if(!$guest_list) {
    $guest_list = GuestList::create(['booking_id' => $booking['id']])
        ->read(['status'])
        ->first();
}

if($guest_list['status'] === 'sent') {
    throw new Exception('guest_list_already_submitted', EQ_ERROR_NOT_ALLOWED);
}

if(empty($params['lang'])) {
    $params['lang'] = $booking['customer_id']['partner_identity_id']['lang_id']['code'] ?? constant('DEFAULT_LANG');
}

if(empty($params['title']) || empty($params['message'])) {
    $template = Template::search([
        // common category [KA - 6]
        ['category_id', '=', 6],
        ['code', '=', 'guestslist_invite'],
        ['type', '=', 'contract']
    ])
        ->read(['parts_ids' => ['name', 'value']], $params['lang'])
        ->first(true);

    if(empty($params['title'])) {
        $params['title'] = strip_tags($getTemplatePartValueByName($template['parts_ids'], 'subject'));

        $params['title'] = str_replace('{booking}', $booking['name'], $params['title']);
        $params['title'] = str_replace('{center}', $booking['center_id']['name'], $params['title']);

        $date_format = Setting::get_value('core', 'locale', 'date_format', 'm/d/Y');
        $params['title'] = str_replace('{date_from}', date($date_format, $booking['date_from']), $params['title']);
        $params['title'] = str_replace('{date_to}', date($date_format, $booking['date_to']), $params['title']);
    }
    if(empty($params['message'])) {
        $params['message'] = $getTemplatePartValueByName($template['parts_ids'], 'body');

        $url = sprintf('%s/guests/#/request/%d?lang=%s',
            rtrim(constant('BACKEND_URL'), '/'),
            $booking['id'],
            $params['lang']
        );

        $link = sprintf('<a href="%s">%s</a>', $url, $url);

        $params['message'] = str_replace('{link}', $link, $params['message']);
    }

    if(empty($params['title']) || empty($params['message'])) {
        throw new Exception('missing_template_part', EQ_ERROR_INVALID_PARAM);
    }
}

$contact = null;
if(isset($params['email'])) {
    $params['email'] = strtolower(trim($params['email']));
    if(!preg_match('/^([_a-z0-9-]+)(\.[_a-z0-9-]+)*@([a-z0-9-]+)(\.[a-z0-9-]+)*(\.[a-z]{2,13})$/', $params['email'])) {
        throw new Exception('invalid_email_address', EQ_ERROR_INVALID_PARAM);
    }

    $contact = $getBookingContactByEmail($booking['contacts_ids'], $params['email']);
    if(is_null($contact)) {
        throw new Exception('invalid_email_address', EQ_ERROR_INVALID_PARAM);
    }
}
else {
    $contact = $getBookingContact($booking['contacts_ids']);
    if(is_null($contact)) {
        throw new Exception('missing_booking_contact_with_email', EQ_ERROR_INVALID_PARAM);
    }
}

// generate signature
$signature = '';
try {
    $data = eQual::run('get', 'identity_center-signature', [
        'center_id' => $booking['center_id']['id'],
        'lang'      => $params['lang']
    ]);

    $signature = (isset($data['signature']))?$data['signature']:'';
}
catch(Exception $e) {
    // ignore errors
}

$params['message'] .= $signature;

$message = new EmailMessage();
$message
    ->setTo($contact['email'])
    ->setSubject($params['title'])
    ->setContentType('text/html')
    ->setBody($params['message']);

Mail::queue($message, 'sale\booking\Booking', $booking['id']);

GuestList::id($guest_list['id'])->update(['is_invite_sent' => true]);

if($params['schedule_reminder'] && Setting::get_value('sale', 'features', 'booking.guestlist.remind_auto', true)) {
    $now = time();
    if($booking['date_from'] > $now) {
        $remind_delay = max(0, (int) Setting::get_value('sale', 'features', 'booking.guestlist.remind_delay', 10));
        $remind_moment = $booking['date_from'] - ($remind_delay * 86400);

        if($remind_moment > $now) {
            $task_name = "booking.guest.email.send.{$booking['id']}";

            // cancel previously scheduled reminder
            $cron->cancel($task_name);

            // schedule a task to check that the guest list has been submitted, if not a reminder will be sent to the customer
            $cron->schedule(
                $task_name,
                $remind_moment,
                'sale_booking_guests_list_check-submitted',
                ['id' => $booking['id']]
            );
        }
        else {
            trigger_error("APP::guest list reminder not scheduled for {$booking['id']} because its starting date is too close.", EQ_REPORT_WARNING);
        }
    }
    else {
        trigger_error("APP::cannot schedule guest list reminder for past booking {$booking['id']}", EQ_REPORT_WARNING);
    }
}

$context
    ->httpResponse()
    ->status(204)
    ->send();
