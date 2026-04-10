import {environment} from '../../../../environments/environment';
import {shouldUseBrowserAppCheck} from '../url/api';

export class AppCheck {
  static isInitialized = false;

  static async getToken(): Promise<string> {
    if (!environment.reCAPTCHAKey || !shouldUseBrowserAppCheck()) {
      return '';
    }

    const {FirebaseAppCheck} = await import(
      /* webpackChunkName: "@capacitor-firebase/app-check" */ '@capacitor-firebase/app-check'
    );
    if (!AppCheck.isInitialized) {
      await FirebaseAppCheck.initialize({siteKey: environment.reCAPTCHAKey, debug: !environment.production});
      AppCheck.isInitialized = true;
    }
    const {token} = await FirebaseAppCheck.getToken({forceRefresh: false});
    return token;
  }
}
