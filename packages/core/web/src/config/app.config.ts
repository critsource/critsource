import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideSectionScrolling } from './section-scrolling';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes, withInMemoryScrolling()),
        // Scrolls to the section of every fragment the router navigates to, on the landing page itself too, such as
        // Features in the header from any page, and to it again on Back and Forward.
        provideSectionScrolling(),
        provideClientHydration(withEventReplay()),
    ],
};
