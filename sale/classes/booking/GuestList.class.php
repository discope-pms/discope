<?php
/*
    This file is part of Symbiose Community Edition <https://github.com/yesbabylon/symbiose>
    Some Rights Reserved, Yesbabylon SRL, 2020-2024
    Licensed under GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/
namespace sale\booking;
use equal\orm\Model;

class GuestList extends Model {

    /** @deprecated */
    public function getTable() {
        return self::getModelTable();
    }

    public static function getModelTable() {
        return 'lodging_sale_booking_guestlist';
    }

    public static function getColumns() {
        return [

            'booking_id' => [
                'type'              => 'many2one',
                'foreign_object'    => 'sale\booking\Booking',
                'description'       => 'The booking the guest list relates to.',
                'onupdate'          => 'onupdateBookingId',
                'readonly'          => true,
                'required'          => true
            ],

            'status' => [
                'type'              => 'string',
                'selection'         => [
                    'pending',
                    'sent'
                ],
                'description'       => 'Status of the GuestList.',
                'default'           => 'pending'
            ],

            'is_invite_sent' => [
                'type'              => 'boolean',
                'description'       => 'Has the guest list invite been sent to the customer.',
                'default'           => false
            ],

            'guest_list_items_ids' => [
                'type'              => 'one2many',
                'foreign_object'    => 'sale\booking\GuestListItem',
                'foreign_field'     => 'guest_list_id',
                'description'       => "The items that refer to the guest list."
            ]

        ];
    }

    protected static function onupdateBookingId($self) {
        $self->read(['booking_id']);
        foreach($self as $id => $guest_list) {
            Booking::id($guest_list['booking_id'])->update(['guest_list_id' => $id]);
        }
    }
}
