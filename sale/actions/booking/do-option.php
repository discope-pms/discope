<?php
/*
    This file is part of the Discope property management software <https://github.com/discope-pms/discope>
    Some Rights Reserved, Discope PMS, 2020-2024
    Original author(s): Yesbabylon SRL
    Licensed under GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use discope\setting\Setting;
use sale\booking\Booking;

[$params, $providers] = eQual::announce([
    'description'   => "Update the status of given booking to 'option'. Related consumptions are added to the planning. Auto-deprecation of the option is scheduled according to setting `sale.booking.option.validity`.",
    'params'        => [
        'id' => [
            'type'          => 'integer',
            'description'   => 'Identifier of the targeted booking.',
            'min'           => 1,
            'required'      => true
        ],
        'no_expiry' => [
            'type'          => 'boolean',
            'description'   => 'The option will remain active without time limit.',
            'default'       => false
        ],
        'free_rental_units' => [
            'type'          => 'boolean',
            'description'   => 'At expiration of the option, automatically release reserved rental units, if any.',
            'default'       => false
        ],
        'days_expiry' => [
            'type'          => 'integer',
            'description'   => 'The number of days for the option to expire.',
            'min'           => 1,
            'default'       => Setting::get_value('sale', 'features', 'option.validity_delay', 10)
        ]
    ],
    'access'        => [
        'visibility'    => 'protected',
        'groups'        => ['booking.default.user']
    ],
    'response'      => [
        'content-type'  => 'application/json',
        'charset'       => 'utf-8',
        'accept-origin' => '*'
    ],
    'providers'     => ['context']
]);

/**
 * @var \equal\php\Context $context
 */
['context' => $context] = $providers;

$booking = Booking::id($params['id'])
    ->read(['status'])
    ->first();

if(!$booking) {
    throw new Exception('unknown_booking', EQ_ERROR_UNKNOWN_OBJECT);
}

if($booking['status'] !== 'quote') {
    throw new Exception('incompatible_status', EQ_ERROR_INVALID_PARAM);
}

// Refresh alerts before the transition starts so they are not part of its transaction.
eQual::run('do', 'sale_booking_check-customer-debtor', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-ages-assignments', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-mealprefs-assignments', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-units-assignments', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-empty', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-overbooking', ['id' => $params['id']]);
eQual::run('do', 'sale_booking_check-sojourns-accomodations', ['id' => $params['id']]);

Booking::id($params['id'])
    ->transition('option', false, [
        'days_expiry'       => $params['days_expiry'],
        'no_expiry'         => $params['no_expiry'],
        'free_rental_units' => $params['free_rental_units']
    ]);

$context
    ->httpResponse()
    ->status(204)
    ->send();
