<?php
/*
    This file is part of the Discope property management software <https://github.com/discope-pms/discope>
    Some Rights Reserved, Discope PMS, 2020-2026
    Original author(s): Yesbabylon SRL
    Licensed under GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use sale\price\Price;
use sale\price\PriceList;

[$params, $providers] = eQual::announce([
    'description'   => 'Clone a price list and its related prices.',
    'params'        => [
        'id' => [
            'type'              => 'many2one',
            'foreign_object'    => 'sale\price\PriceList',
            'description'       => 'Identifier of the price list to clone.',
            'required'          => true
        ],
        'name' => [
            'type'              => 'string',
            'description'       => 'The name of the price list to create.',
            'required'          => true,
            'default'           => function($id = null) {
                if($id < 1) {
                    return null;
                }

                $priceList = PriceList::id($id)
                    ->read(['name'])
                    ->first();

                return $priceList['name'] ?? null;
            }
        ],
        'date_from' => [
            'type'              => 'date',
            'description'       => 'The start date of the new price list.',
            'required'          => true,
            'default'           => function($id = null) {
                if($id < 1) {
                    return null;
                }

                $priceList = PriceList::id($id)
                    ->read(['date_from'])
                    ->first();

                return $priceList['date_from'] ?? null;
            }
        ],
        'date_to' => [
            'type'              => 'date',
            'description'       => 'The end date of the new price list.',
            'required'          => true,
            'default'           => function($id = null) {
                if($id < 1) {
                    return null;
                }

                $priceList = PriceList::id($id)
                    ->read(['date_to'])
                    ->first();

                return $priceList['date_to'] ?? null;
            }
        ]
    ],
    'access'        => [
        'visibility'    => 'protected',
        'groups'        => ['sale.default.user']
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

if($params['date_from'] >= $params['date_to']) {
    throw new Exception('invalid_date_range', EQ_ERROR_INVALID_PARAM);
}

$priceList = PriceList::id($params['id'])
    ->read([
        'price_list_category_id',
        'prices_ids' => [
            'price',
            'type',
            'calculation_method_id',
            'accounting_rule_id',
            'analytic_section_id',
            'product_id',
            'has_rate_class',
            'rate_class_id'
        ]
    ])
    ->first();

if(!$priceList) {
    throw new Exception('unknown_price_list', EQ_ERROR_UNKNOWN_OBJECT);
}

$pricesToClone = [];
foreach($priceList['prices_ids'] as $price) {
    if(is_null($price['product_id'])) {
        trigger_error(
            "APP::Skipping unusable price {$price['id']} while cloning price list {$params['id']}.",
            EQ_REPORT_WARNING
        );
        continue;
    }

    if(is_null($price['price'])) {
        trigger_error(
            "APP::Defaulting null price {$price['id']} to 0.0 while cloning price list {$params['id']}.",
            EQ_REPORT_WARNING
        );
    }

    $pricesToClone[] = $price;
}

$clonePriceList = PriceList::create([
    'name'                      => $params['name'],
    'date_from'                 => $params['date_from'],
    'date_to'                   => $params['date_to'],
    'status'                    => 'pending',
    'price_list_category_id'    => $priceList['price_list_category_id']
])
    ->first();

foreach($pricesToClone as $price) {
    try {
        Price::create([
            'price_list_id'          => $clonePriceList['id'],
            'price'                  => $price['price'] ?? 0.0,
            'type'                   => $price['type'],
            'calculation_method_id'  => $price['calculation_method_id'],
            'accounting_rule_id'     => $price['accounting_rule_id'],
            'analytic_section_id'    => $price['analytic_section_id'],
            'product_id'             => $price['product_id'],
            'has_rate_class'         => $price['has_rate_class'],
            'rate_class_id'          => $price['rate_class_id']
        ]);
    }
    catch(Exception $e) {
        trigger_error("ORM::error while creating price - ".$e->getMessage(), EQ_REPORT_DEBUG);
    }
}

$context
    ->httpResponse()
    ->status(201)
    ->body(['id' => $clonePriceList['id']])
    ->send();
