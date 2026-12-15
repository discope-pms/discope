import { NgModule, LOCALE_ID } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { DateAdapter, MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { Platform, PlatformModule } from '@angular/cdk/platform';

import { SharedLibModule, AuthInterceptorService, CustomDateAdapter } from 'sb-shared-lib';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';

import { AppRoutingModule } from './app-routing.module';
import { AppRootComponent } from './app.root.component';
import { AppComponent } from './in/app.component';
import { LayoutComponent } from './in/_layout/layout/layout.component';
import { UserSettingsComponent } from './in/user-settings/user-settings.component';
import { AppSharedComponentsModule } from './in/_components/shared-components.module';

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

import { AppSharedPipesModule } from './_pipes/shared-pipes.module';
import { TranslationService } from './_services/translation.service';

import { HttpErrorInterceptorService } from './_services/HttpErrorInterceptorService';

/* HTTP requests interception dependencies */
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';

registerLocaleData(localeFr);

@NgModule({
    declarations: [
        AppRootComponent,
        AppComponent,
        LayoutComponent,
        UserSettingsComponent,
        AuthRecoverPasswordComponent,
        AuthRecoverUsernameComponent,
        AuthSigninComponent,
        AuthSigninPasswordComponent,
        AuthSigninPasskeyComponent,
        AuthSigninPasskeyCreateFirstComponent,
        AuthSigninTotpkeyCreateFirstComponent,
        AuthLevelComponent,
        AuthResetComponent,
        AuthSignupComponent,
        AuthSignupSentComponent,
        AuthSigninTotpComponent,
        AuthSigninEmailOtpComponent
    ],
    imports: [
        AppRoutingModule,
        BrowserModule,
        BrowserAnimationsModule,
        SharedLibModule,
        AppSharedComponentsModule,
        MatNativeDateModule,
        PlatformModule,
        AppSharedPipesModule,
        NgxMaterialTimepickerModule.setOpts('fr-BE', 'latn')
    ],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true },
        { provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: {duration: 4000, horizontalPosition: 'start' }},
        { provide: MAT_DATE_LOCALE, useValue: 'fr-BE' },
        { provide: LOCALE_ID, useValue: 'fr-BE' },
        { provide: DateAdapter, useClass: CustomDateAdapter, deps: [MAT_DATE_LOCALE, Platform] },
        TranslationService,
        HttpErrorInterceptorService
    ],
    exports: [],
    bootstrap: [AppRootComponent]
})
export class AppModule {
}
