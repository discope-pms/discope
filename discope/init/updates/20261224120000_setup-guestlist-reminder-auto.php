<?php
/*
    This file is part of the Discope property management software <https://github.com/discope-pms/discope>
    Some Rights Reserved, Discope PMS, 2020-2026
    Licensed under GNU AGPL 3 license <http://www.gnu.org/licenses/>
*/

use discope\setting\Setting;

if(is_null(Setting::get_value('sale', 'features', 'booking.guestlist.remind_auto'))) {
    Setting::assert_value('sale', 'features', 'booking.guestlist.remind_auto', false);
}
