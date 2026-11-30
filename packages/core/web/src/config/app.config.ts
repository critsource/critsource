import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideSectionScrolling } from './section-scrolling';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes, withInMemoryScrolling()),
        // Scrolls to the element with the id of the fragment that a link or the code navigates to, such as the section
        // of Features in the header from any page. Its JSDoc says what it does on Back and Forward.
        provideSectionScrolling(),
        provideClientHydration(withEventReplay()),
    ],
};
