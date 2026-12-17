import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { IGX_INPUT_GROUP_TYPE } from '@infragistics/igniteui-angular/input-group';

import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimations(),
    // すべての IgxInputGroup のタイプを一括で box にする
    { provide: IGX_INPUT_GROUP_TYPE, useValue: 'box' },
  ],
};
