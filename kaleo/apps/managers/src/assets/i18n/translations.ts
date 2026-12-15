export const translations: { [lang: string]: { [key: string]: string } } = {
    'en': {
        'TYPE_METER_WATER': 'Water',
        'TYPE_METER_GAS': 'Gas',
        'TYPE_METER_ELECTRICITY': 'Electricity',
        'TYPE_METER_GAS_TANK': 'Gas tank',
        'TYPE_METER_OIL_TANK': 'oil tank',

        /**
         * /auth
         */
        "AUTH_SIGNIN_TITLE": "Connection",
        "AUTH_SIGNIN_TITLE_WELCOME": "Welcome",
        "AUTH_SIGNIN_TITLE_CONNECTED": "Connected",
        "AUTH_SIGNIN_TITLE_MFA_REQUIRED": "MFA required",
        "AUTH_SIGNIN_SIGNIN": "Sign in",
        "AUTH_SIGNIN_USERNAME": "Username or email address",
        "AUTH_SIGNIN_PASSWORD": "Password",
        "AUTH_SIGNIN_ACTION_LOGIN": "Connect",
        "AUTH_SIGNIN_ACTION_PASSKEY_LOGIN": "Use passkey to confirm",
        "AUTH_SIGNIN_ACTION_CREATE_PASSKEY": "Create a passkey",
        "AUTH_SIGNIN_ACTION_CREATE_TOTPKEY": "Set up an authenticator code",
        "AUTH_SIGNIN_ACTION_TOTPKEY_AUTH_CODE": "Authentication code",
        "AUTH_SIGNIN_ACTION_VALIDATE_TOTPKEY_CREATION": "Validate the creation",
        "AUTH_SIGNIN_ACTION_RECOVER_USERNAME": "Recover username",
        "AUTH_SIGNIN_ACTION_RECOVER": "Recover password",
        "AUTH_SIGNIN_ACTION_REGISTER": "Create a new account",
        "AUTH_SIGNIN_ACTION_SWITCH_USER": "Switch user",
        "AUTH_SIGNIN_ACTION_TRY_ANOTHER_WAY": "Try another way",
        "AUTH_SIGNIN_ACTION_IGNORE_AND_CONTINUE": "Ignore and continue",
        "AUTH_SIGNIN_DONT_SHOW_AGAIN": "Don't show again",
        "AUTH_LEVEL_TITLE": "Privileges elevation",
        "AUTH_LEVEL_SUBTITLE": "Sign in",
        "AUTH_LEVEL_ACTION_TRY_ANOTHER_WAY": "Try another way",
        "AUTH_LEVEL_ACTION_PASSKEY_LOGIN": "Use passkey to confirm",
        "AUTH_LEVEL_ERROR_NO_PASSKEY": "You need to create a passkey to elevate your privileges",
        "AUTH_LEVEL_SUCCESS": "Success",
        "AUTH_SIGNUP_TITLE": "New Account",
        "AUTH_SIGNUP_SIGNUP": "Sign up",
        "AUTH_SIGNUP_USERNAME": "Username",
        "AUTH_SIGNUP_EMAIL": "Email",
        "AUTH_SIGNUP_PASSWORD": "Password",
        "AUTH_SIGNIN_AUTH_CODE": "Authentication code",
        "AUTH_SIGNIN_AUTH_CODE_SENT_BY_EMAIL": "An authentication code has been sent to your email address.",
        "AUTH_SIGNUP_CONFIRM": "Confirmation",
        "AUTH_SIGNUP_ACTION_SIGNUP": "Sign up",
        "AUTH_SIGNUP_SENT_TITLE": "Account creation",
        "AUTH_SIGNUP_SENT_SIGNUP": "Confirmation request has been sent",
        "AUTH_SIGNUP_SENT_MESSAGE": "A message with a verification link has been sent to your email address. Please click on the link of that message in order to continue the registration process. If you have not reveived the verification email, please check your \"Spam\" or \"Bulk Email\" folder. You can also click the resend button below to have another email sent to you.",
        "AUTH_SIGNUP_SENT_ACTION_RESEND": "Resend confirmation message",
        "AUTH_RECOVER_PASSWORD_MESSAGE_SUBMITTED": "If the email address matches a known account, instructions for password recovery have been sent to it.",
        "AUTH_RECOVER_PASSWORD_TITLE": "Reset password",
        "AUTH_RECOVER_PASSWORD_SUBTITLE": "Forgot password?",
        "AUTH_RECOVER_PASSWORD_EMAIL": "Email address",
        "AUTH_RECOVER_PASSWORD_ACTION_RECOVER": "Recover",
        "AUTH_RECOVER_PASSWORD_ACTION_SIGNIN": "Sign in",
        "AUTH_RECOVER_USERNAME_MESSAGE_SUBMITTED": "If the email address matches a known account, your username has been sent to it.",
        "AUTH_RECOVER_USERNAME_TITLE": "Recover",
        "AUTH_RECOVER_USERNAME_SUBTITLE": "Forgot username?",
        "AUTH_RECOVER_USERNAME_EMAIL": "Email address",
        "AUTH_RECOVER_USERNAME_ACTION_RECOVER": "Recover",
        "AUTH_RECOVER_USERNAME_ACTION_SIGNIN": "Sign in",
        "AUTH_RESET_TITLE" : "New password",
        "AUTH_RESET_SUBTITLE": "Define a new password",
        "AUTH_RESET_PASSWORD": "Password",
        "AUTH_RESET_PASSWORD_HINT": "Minimum 8 characters, including 1 digit, 1 uppercase letter, 1 lowercase letter, and 1 special character (#?!@$%^*-).",
        "AUTH_RESET_CONFIRM": "Confirm",
        "AUTH_RESET_ACTION_SUBMIT": "Reset",
        "AUTH_RESET_ACTION_SIGNIN": "Sign in",
        "AUTH_ERROR_MISSING_USERNAME": "Username is mandatory",
        "AUTH_ERROR_INVALID_USERNAME": "Invalid username (min 6 chars)",
        "AUTH_ERROR_MISSING_EMAIL": "Email is mandatory",
        "AUTH_ERROR_INVALID_EMAIL": "Invalid email address",
        "AUTH_ERROR_MISSING_PASSWORD": "Password is mandatory",
        "AUTH_ERROR_INVALID_PASSWORD": "Invalid password (min 8 chars)",
        "AUTH_ERROR_CONFIRM_MISMATCH": "Password and confirmation mismatch",
        "AUTH_ERROR_INVALID_USERNAME_USER_NOT_FOUND": "Invalid username.",
        "AUTH_ERROR_INVALID_USERNAME_OR_PASSWORD": "Invalid username or password.",
        "AUTH_ERROR_EXISTING_USERNAME_OR_LOGIN": "An account already exists with email or username.",
        "AUTH_ERROR_PASSKEY_AUTH": "An error occurred during the authentication process with your passkey.",
        "AUTH_ERROR_PASSKEY_CREATE": "An error occurred during the creation of your passkey.",
        "AUTH_ERROR_SERVER_ERROR": "A server error occurred. Please try later or contact support.",
        "AUTH_ERROR_EXPIRED_TOKEN": "Authentication token expired, please restart the authentication process.",
        "AUTH_ERROR_EMAIL_OTP_KEY_EXPIRED_TOKEN": "The authentication code sent by email has expired. Please restart the authentication process.",
        "AUTH_ERROR_FAILED_ATTEMPS_REACHED": "The failed attempts limit has been reached.",
        "AUTH_ERROR_TOTPKEY_CREATE": "An error occurred during the creation of your authenticator code.",
        "AUTH_ERROR_INVALID_AUTH_CODE": "Please enter a valid {{digits}}-digit authentication code",
        "AUTH_ERROR_AUTH_CODE_MISMATCH": "Authentication code mismatch",
        "AUTH_ERROR_MISSING_AUTH_CODE": "Missing authentication code",
        "AUTH_SIGNIN_ACTION_GO_TO_CREATE_PASSKEY": "Create a passkey",
        "AUTH_SIGNIN_ACTION_GO_TO_CREATE_TOTPKEY": "Set up an authenticator code",

        /**
         * /user-settings
         */
        'USER_SETTINGS_TITLE': 'User',
        'USER_SETTINGS_SIGN_OUT_BTN': 'Sign out',

        /**
         * /booking-inspection
         */
        'BOOKING_INSPECTION_TITLE': 'Booking {bookingName}',
        'BOOKING_INSPECTION_NO_CONSUMPTION_READINGS_YET': 'No consumption readings yet',
        'BOOKING_INSPECTION_CONFIRM_BTN': 'Confirm',
        'CONSUMPTION_METER_READING_NEW_TITLE': 'New meter reading',
        'CONSUMPTION_METER_READING_NEW_METER_FIELD': 'Consumption Meter',
        'CONSUMPTION_METER_READING_NEW_INDEX_VALUE_FIELD': 'Actual Index Value',
        'CONSUMPTION_METER_READING_NEW_EMPTY_TABLE': 'No more consumption meter for this center',
        'CONSUMPTION_METER_READING_NEW_SAVE_BTN': 'Save',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_TITLE': 'Confirmation',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_EMPTY_TABLE': 'No consumption meter readings',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_RECIPIENTS_TITLE': 'Recipients',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_RECIPIENT_X': 'Recipient {x}',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_SAVE_BTN': 'Send',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_BOOKING_INFO': 'Booking {bookingName}',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_READING_INDEX': 'Index',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_READING_UNIT_PRICE': 'Unit price',

        /**
         * /bookings
         */
        'BOOKINGS_PENDING_TITLE': 'Pending bookings',
        'BOOKINGS_PENDING_EMPTY_TABLE': 'No pending booking',
        'BOOKINGS_UPCOMING_TITLE': 'Upcoming bookings',
        'BOOKINGS_UPCOMING_EMPTY_TABLE': 'No upcoming booking',

        /**
         * /consumption-meters
         */
        'CONSUMPTION_METERS_TITLE': 'Consumption meters',
        'CONSUMPTION_METERS_EMPTY_TABLE': 'No consumption meter yet',

        /**
         * /consumption-meter/new
         */
        'CONSUMPTION_METER_NEW_TITLE': 'New consumption meter',
        'CONSUMPTION_METER_NEW_SAVE_BTN': 'Save',

        /**
         * /consumption-meter/:consumption_meter_id
         */
        'CONSUMPTION_METER_EDIT_TITLE': 'Consumption meter',
        'CONSUMPTION_METER_EDIT_SAVE_BTN': 'Save',

        /**
         * Consumption meter form
         */
        'CONSUMPTION_METER_FORM_TYPE_METER': 'Type of Meter',
        'CONSUMPTION_METER_FORM_METER_UNIT': 'Meter Unit',
        'CONSUMPTION_METER_FORM_METER_NUMBER': 'Meter Number',
        'CONSUMPTION_METER_FORM_HAS_EAN': 'Has EAN',
        'CONSUMPTION_METER_FORM_METER_EAN': 'Meter EAN',
        'CONSUMPTION_METER_FORM_PRODUCT': 'Product',
        'CONSUMPTION_METER_FORM_INDEX_VALUE': 'Index Value',
        'CONSUMPTION_METER_FORM_COEFFICIENT': 'Coefficient'
    },
    'fr': {
        'TYPE_METER_WATER': 'Eau',
        'TYPE_METER_GAS': 'Gaz',
        'TYPE_METER_ELECTRICITY': 'Électricité',
        'TYPE_METER_GAS_TANK': 'Réservoir de gaz',
        'TYPE_METER_OIL_TANK': 'Cuve à mazout',

        /**
         * /auth
         */
        "AUTH_SIGNIN_TITLE": "Connexion",
        "AUTH_SIGNIN_TITLE_WELCOME": "Bienvenue",
        "AUTH_SIGNIN_TITLE_CONNECTED": "Connecté",
        "AUTH_SIGNIN_TITLE_MFA_REQUIRED": "MFA requis",
        "AUTH_SIGNIN_SIGNIN": "S'identifier",
        "AUTH_SIGNIN_USERNAME": "Nom d'utilisateur ou Adresse email",
        "AUTH_SIGNIN_PASSWORD": "Mot de passe",
        "AUTH_SIGNIN_ACTION_LOGIN": "Connexion",
        "AUTH_SIGNIN_ACTION_PASSKEY_LOGIN": "Utiliser une clé d'accès pour confirmer",
        "AUTH_SIGNIN_ACTION_CREATE_PASSKEY": "Créer une clé d'accès",
        "AUTH_SIGNIN_ACTION_CREATE_TOTPKEY": "Configurer un code d’authentification",
        "AUTH_SIGNIN_ACTION_VALIDATE_TOTPKEY_CREATION": "Valider la création",
        "AUTH_SIGNIN_ACTION_TOTPKEY_AUTH_CODE": "Code d'authentification",
        "AUTH_SIGNIN_ACTION_RECOVER_USERNAME": "Identifiant oublié ?",
        "AUTH_SIGNIN_ACTION_RECOVER": "Mot de passe oublié ?",
        "AUTH_SIGNIN_ACTION_REGISTER": "Créer un nouveau compte",
        "AUTH_SIGNIN_ACTION_SWITCH_USER": "Changer d'utilisateur",
        "AUTH_SIGNIN_ACTION_TRY_ANOTHER_WAY": "Essayer une autre méthode",
        "AUTH_SIGNIN_ACTION_IGNORE_AND_CONTINUE": "Ignorer et continuer",
        "AUTH_SIGNIN_DONT_SHOW_AGAIN": "Ne plus demander",
        "AUTH_LEVEL_TITLE": "Élévation des privilèges",
        "AUTH_LEVEL_SUBTITLE": "S'identifier",
        "AUTH_LEVEL_ACTION_TRY_ANOTHER_WAY": "Essayer une autre méthode",
        "AUTH_LEVEL_ACTION_PASSKEY_LOGIN": "Utiliser une clé d'accès pour confirmer",
        "AUTH_LEVEL_ERROR_NO_PASSKEY": "Vous devez créer une clé d'accès pour élever vos privilèges",
        "AUTH_LEVEL_SUCCESS": "Succès",
        "AUTH_SIGNUP_TITLE": "Nouveau compte",
        "AUTH_SIGNUP_SIGNUP": "S'inscrire",
        "AUTH_SIGNUP_USERNAME": "Nom d'utilisateur",
        "AUTH_SIGNUP_EMAIL": "Email",
        "AUTH_SIGNUP_PASSWORD": "Mot de passe",
        "AUTH_SIGNIN_AUTH_CODE": "Code d'authentification",
        "AUTH_SIGNIN_AUTH_CODE_SENT_BY_EMAIL": "Un code d'authentification a été envoyé à votre adresse email.",
        "AUTH_SIGNUP_CONFIRM": "Confirmation",
        "AUTH_SIGNUP_ACTION_SIGNUP": "S'inscrire",
        "AUTH_SIGNUP_SENT_TITLE": "Création de compte",
        "AUTH_SIGNUP_SENT_SIGNUP": "Demande de confirmation envoyée",
        "AUTH_SIGNUP_SENT_MESSAGE": "Un message contenant un lien de verification a été envoyé à votre adresse email. Veuillez cliquer sur le lien de ce message pour continuer la création de votre compte.",
        "AUTH_SIGNUP_SENT_ACTION_RESEND": "Renvoyer le message de confirmation",
        "AUTH_RECOVER_PASSWORD_MESSAGE_SUBMITTED": "Si l'adresse email correspond à un compte connu, les instructions de récupération de mot de passe y ont été envoyées.",
        "AUTH_RECOVER_PASSWORD_TITLE": "Réinitialiser le mot de passe",
        "AUTH_RECOVER_PASSWORD_SUBTITLE": "Mot de passe oublié ?",
        "AUTH_RECOVER_PASSWORD_EMAIL": "Adresse email",
        "AUTH_RECOVER_PASSWORD_ACTION_RECOVER": "Réinitialiser",
        "AUTH_RECOVER_PASSWORD_ACTION_SIGNIN": "S'identifer",
        "AUTH_RECOVER_USERNAME_MESSAGE_SUBMITTED": "Si l'adresse email correspond à un compte connu, votre nom d'utilisateur y a été envoyé.",
        "AUTH_RECOVER_USERNAME_TITLE": "Récupérer le nom d'utilisateur",
        "AUTH_RECOVER_USERNAME_SUBTITLE": "Nom d'utilisateur oublié ?",
        "AUTH_RECOVER_USERNAME_EMAIL": "Adresse email",
        "AUTH_RECOVER_USERNAME_ACTION_RECOVER": "Récupérer",
        "AUTH_RECOVER_USERNAME_ACTION_SIGNIN": "S'identifer",
        "AUTH_RESET_TITLE" : "Nouveau mot de passe",
        "AUTH_RESET_SUBTITLE": "Définir un nouveau mot de passe",
        "AUTH_RESET_PASSWORD": "Mot de passe",
        "AUTH_RESET_PASSWORD_HINT": "Minimum 8 caractères, dont 1 chiffre, 1 majuscule, 1 minuscule et 1 caractère spécial (#?!@$%^*-).",
        "AUTH_RESET_CONFIRM": "Confirmation",
        "AUTH_RESET_ACTION_SUBMIT": "Réinitialiser",
        "AUTH_RESET_ACTION_SIGNIN": "S'identifier",
        "AUTH_ERROR_MISSING_USERNAME": "Nom d'utilisateur requis",
        "AUTH_ERROR_INVALID_USERNAME": "Nom d'utilisateur invalide (min 6 car.)",
        "AUTH_ERROR_MISSING_EMAIL": "Adresse email requise",
        "AUTH_ERROR_INVALID_EMAIL": "Adresse email invalide",
        "AUTH_ERROR_MISSING_PASSWORD": "Mot de passe requis",
        "AUTH_ERROR_INVALID_PASSWORD": "Mot de passe invalide (min 8 car.)",
        "AUTH_ERROR_CONFIRM_MISMATCH": "Confirmation différente du mot de passe",
        "AUTH_ERROR_INVALID_USERNAME_USER_NOT_FOUND": "Nom d'utilisateur invalide.",
        "AUTH_ERROR_INVALID_USERNAME_OR_PASSWORD": "Nom d'utilisateur ou mot de passe invalide.",
        "AUTH_ERROR_EXISTING_USERNAME_OR_LOGIN": "Un compte existe déjà avec ce nom d'utilisateur ou cette adresse email.",
        "AUTH_ERROR_PASSKEY_AUTH": "Une erreur s'est produite lors du processus d'authentification avec votre clé d'accès.",
        "AUTH_ERROR_PASSKEY_CREATE": "Une erreur s'est produite lors de la création de votre clé d'accès.",
        "AUTH_ERROR_SERVER_ERROR": "Une erreur s'est produite au niveau du serveur. Veuillez réessayer dans quelques minutes.",
        "AUTH_ERROR_EXPIRED_TOKEN": "Token d'authentification expiré, merci de recommencé la procédure de connexion.",
        "AUTH_ERROR_EMAIL_OTP_KEY_EXPIRED_TOKEN": "Le code d'authentification envoyé par e-mail a expiré. Veuillez recommencer la procédure d'authentification.",
        "AUTH_ERROR_FAILED_ATTEMPS_REACHED": "La limite de tentatives infructueuses a été atteinte.",
        "AUTH_ERROR_TOTPKEY_CREATE": "Une erreur s'est produite lors de la création de votre code d'authentification.",
        "AUTH_ERROR_INVALID_AUTH_CODE": "Veuillez saisir un code d'authentification valide à {{digits}} chiffres.",
        "AUTH_ERROR_AUTH_CODE_MISMATCH": "Le code d'authentification ne correspond pas",
        "AUTH_ERROR_MISSING_AUTH_CODE": "Code d'authentification manquant",
        "AUTH_SIGNIN_ACTION_GO_TO_CREATE_PASSKEY": "Créer une clé d'accès",
        "AUTH_SIGNIN_ACTION_GO_TO_CREATE_TOTPKEY": "Configurer un code d'authentification",

        /**
         * /user-settings
         */
        'USER_SETTINGS_TITLE': 'Utilisateur',
        'USER_SETTINGS_SIGN_OUT_BTN': 'Se déconnecter',

        /**
         * /booking-inspection
         */
        'BOOKING_INSPECTION_TITLE': 'Réservation {bookingName}',
        'BOOKING_INSPECTION_NO_CONSUMPTION_READINGS_YET': 'Pas encore de relevé de consommation',
        'BOOKING_INSPECTION_CONFIRM_BTN': 'Valider',
        'CONSUMPTION_METER_READING_NEW_TITLE': 'Nouveau relevé compteur',
        'CONSUMPTION_METER_READING_NEW_METER_FIELD': 'Compteur',
        'CONSUMPTION_METER_READING_NEW_INDEX_VALUE_FIELD': 'Index actuel',
        'CONSUMPTION_METER_READING_NEW_EMPTY_TABLE': 'Plus de compteur pour ce centre',
        'CONSUMPTION_METER_READING_NEW_SAVE_BTN': 'Enregistrer',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_TITLE': 'Confirmation',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_EMPTY_TABLE': 'Aucun relevé de compteur',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_RECIPIENTS_TITLE': 'Destinataires',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_RECIPIENT_X': 'Destinataire {x}',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_SAVE_BTN': 'Envoyer',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_BOOKING_INFO': 'Réservation {bookingName}',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_READING_INDEX': 'Index',
        'CONSUMPTION_METER_INSPECTION_CONFIRM_READING_UNIT_PRICE': 'Prix unitaire',

        /**
         * /bookings
         */
        'BOOKINGS_PENDING_TITLE': 'Réservations en cours',
        'BOOKINGS_PENDING_EMPTY_TABLE': 'Aucune réservation',
        'BOOKINGS_UPCOMING_TITLE': 'Réservations à venir',
        'BOOKINGS_UPCOMING_EMPTY_TABLE': 'Aucune réservation',

        /**
         * /consumption-meters
         */
        'CONSUMPTION_METERS_TITLE': 'Compteurs',
        'CONSUMPTION_METERS_EMPTY_TABLE': 'Pas encore de compteur',

        /**
         * /consumption-meter/new
         */
        'CONSUMPTION_METER_NEW_TITLE': 'Nouveau compteur',
        'CONSUMPTION_METER_NEW_SAVE_BTN': 'Enregistrer',

        /**
         * /consumption-meter/:consumption_meter_id
         */
        'CONSUMPTION_METER_EDIT_TITLE': 'Compteur',
        'CONSUMPTION_METER_EDIT_SAVE_BTN': 'Enregistrer',

        /**
         * Consumption meter form
         */
        'CONSUMPTION_METER_FORM_TYPE_METER': 'Type de compteur',
        'CONSUMPTION_METER_FORM_METER_UNIT': 'Unités',
        'CONSUMPTION_METER_FORM_METER_NUMBER': 'Code',
        'CONSUMPTION_METER_FORM_HAS_EAN': 'EAN ?',
        'CONSUMPTION_METER_FORM_METER_EAN': 'EAN',
        'CONSUMPTION_METER_FORM_PRODUCT': 'Produit',
        'CONSUMPTION_METER_FORM_INDEX_VALUE': 'Index initial',
        'CONSUMPTION_METER_FORM_COEFFICIENT': 'Coefficient'
    }
};
