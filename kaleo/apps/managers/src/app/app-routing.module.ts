import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AppComponent } from './in/app.component';
import { AuthRecoverPasswordComponent } from './in/auth/recover/password/auth.recover.password.component';
import { AuthRecoverUsernameComponent } from './in/auth/recover/username/auth.recover.username.component';
import { AuthSigninComponent } from './in/auth/signin/auth.signin.component';
import { AuthSigninPasswordComponent } from './in/auth/signin/password/auth.signin.password.component';
import { AuthSigninPasskeyComponent } from './in/auth/signin/passkey/auth.signin.passkey.component';
import { AuthSigninPasskeyCreateFirstComponent } from './in/auth/signin/passkey-create-first/auth.signin.passkey-create-first.component';
import { AuthSigninTotpkeyCreateFirstComponent } from './in/auth/signin/totpkey-create-first/auth.signin.totpkey-create-first.component';
import { AuthLevelComponent } from './in/auth/level/auth.level.component';
import { AuthResetComponent } from './in/auth/reset/auth.reset.component';
import { AuthSignupComponent } from './in/auth/signup/auth.signup.component';
import { AuthSignupSentComponent } from './in/auth/signup/sent/auth.signup.sent.component';
import { AuthSigninTotpComponent } from './in/auth/signin/totp/auth.signin.totp.component';
import { AuthSigninEmailOtpComponent } from './in/auth/signin/email-otp/auth.signin.email-otp.component';
import { UserSettingsComponent } from './in/user-settings/user-settings.component';
import { LayoutComponent } from './in/_layout/layout/layout.component';

const routes: Routes = [
    /*
        Route for the default path '/', which will match AppComponent
        Redirects to '/bookings/pending'
    */
    {
        path: '',
        component: AppComponent,
        pathMatch: 'full'
    },

    /*
        Routes specific to current app
    */
    {
        path: 'auth/signup',
        component: AuthSignupComponent
    },
    {
        path: 'auth/signup/sent',
        component: AuthSignupSentComponent
    },
    {
        path: 'auth/signin',
        component: AuthSigninComponent
    },
    {
        path: 'auth/signin/password',
        component: AuthSigninPasswordComponent
    },
    {
        path: 'auth/signin/passkey',
        component: AuthSigninPasskeyComponent
    },
    {
        path: 'auth/signin/passkey-create-first',
        component: AuthSigninPasskeyCreateFirstComponent
    },
    {
        path: 'auth/signin/totp',
        component: AuthSigninTotpComponent
    },
    {
        path: 'auth/signin/email-otp',
        component: AuthSigninEmailOtpComponent
    },
    {
        path: 'auth/signin/totpkey-create-first',
        component: AuthSigninTotpkeyCreateFirstComponent
    },
    {
        path: 'auth/level/:level',
        component: AuthLevelComponent
    },
    {
        path: 'auth/recover/password',
        component: AuthRecoverPasswordComponent
    },
    {
        path: 'auth/recover/username',
        component: AuthRecoverUsernameComponent
    },
    {
        path: 'auth/reset/:token',
        component: AuthResetComponent
    },

    /*
       Routes under the LayoutComponent
       The empty path here ensures it matches for any routes without an initial segment
    */
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'user-settings',
                component: UserSettingsComponent
            },
            {
                path: 'center/:center_id',
                loadChildren: () => import('./in/center/center.module').then(m => m.AppCenterModule)
            },
            {
                path: 'bookings',
                loadChildren: () => import('./in/bookings/bookings.module').then(m => m.AppBookingsModule)
            },
            {
                path: 'booking-inspection/:booking_inspection_id',
                loadChildren: () => import('./in/booking-inspection/booking-inspection.module').then(m => m.AppBookingInspectionModule)
            }
        ]
    },

    /*
        Wildcard route for any other paths
        Redirects to '/bookings/pending'
    */
    {
        path: '**',
        component: AppComponent
    }
];

@NgModule({
    imports: [
        RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, onSameUrlNavigation: 'reload', useHash: true })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule { }
