<?php

use discope\setting\Setting;

return function (Closure $act): Closure {
    return function ($data) use ($act) {
        $previous_value = Setting::get_value('sale', 'features', 'booking.guestlist', false);

        if(Setting::set_value('sale', 'features', 'booking.guestlist', true) === false) {
            throw new RuntimeException('Unable to enable the guest list for the test.');
        }

        try {
            return $act($data);
        }
        finally {
            Setting::set_value('sale', 'features', 'booking.guestlist', $previous_value);
        }
    };
};
