<?php
/*
    This file is part of the Discope property management software.
    Author: Yesbabylon SRL, 2020-2024
    License: GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use discope\setting\Setting;
use sale\booking\Booking;

[$params, $providers] = eQual::announce([
    'description'   => 'Check whether the guest list has been submitted after the configured reminder delay, if not a reminder is sent to the customer.',
    'params'        => [
        'id' => [
            'type'          => 'integer',
            'description'   => 'Identifier of the booking.',
            'required'      => true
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
    'providers'     => ['context', 'dispatch']
]);

/**
 * @var \equal\php\Context          $context
 * @var \equal\dispatch\Dispatcher  $dispatch
 */
['context' => $context, 'dispatch' => $dispatch] = $providers;

if(
    !Setting::get_value('sale', 'features', 'booking.guestlist', false)
    || !Setting::get_value('sale', 'features', 'booking.guestlist.remind_auto', true)
) {
    $dispatch->cancel('lodging.booking.guest.reminder.failed', 'sale\booking\Booking', $params['id']);
    $context->httpResponse()->status(204)->send();
    return;
}

$booking = Booking::id($params['id'])
    ->read([
        'center_office_id',
        'guest_list_id'     => ['status'],
        'contacts_ids'      => ['is_direct_contact', 'email'],
        'customer_id'       => ['partner_identity_id' => ['lang_id' => ['code']]]
    ])
    ->first(true);

if(!$booking) {
    throw new Exception("unknown_booking", EQ_ERROR_UNKNOWN_OBJECT);
}

if(!$booking['guest_list_id']) {
    throw new Exception("unknown_guest_list", EQ_ERROR_UNKNOWN_OBJECT);
}

$recipient = [
    'email' => '',
    'lang'  => ''
];

$httpResponse = $context->httpResponse();

$result = $booking['id'];
if($booking['guest_list_id']['status'] == 'pending'){
    foreach($booking['contacts_ids'] as $contact) {
        if($contact['is_direct_contact']) {
            $recipient['email'] = $contact['email'];
            $recipient['lang'] = $booking['customer_id']['partner_identity_id']['lang_id']['code'];
            break;
        }
    }

    if(empty($recipient['email'])) {
        $dispatch->emit(
            'lodging.booking.guest.reminder.failed',
            'sale\booking\Booking',
            $booking['id'],
            [
                'severity'      => 'important',
                'controller'    => 'sale_booking_guests_list_check-submitted',
                'params'        => ['id' => $booking['id']],
                'group_id'      => $booking['center_office_id']
            ]
        );

        $httpResponse->status(eq_error_http(EQ_ERROR_MISSING_PARAM));
    }
    else {
        $dispatch->cancel('lodging.booking.guest.reminder.failed', 'sale\booking\Booking', $booking['id']);

        eQual::run('do', 'sale_booking_guests_list_send-reminder', [
            'id'    => $booking['id'],
            'email' => $recipient['email'],
            'lang'  => $recipient['lang']
        ]);
    }
}
else {
    $dispatch->cancel('lodging.booking.guest.reminder.failed', 'sale\booking\Booking', $booking['id']);
}

$httpResponse
    ->body($result)
    ->send();
