import { mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from '@critsource/core-web';
import { serverRoutes } from './server.routes';

export const serverConfig = mergeApplicationConfig(appConfig, {
    providers: [provideServerRendering(withRoutes(serverRoutes))],
});
