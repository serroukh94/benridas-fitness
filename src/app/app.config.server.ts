import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes, RenderMode } from '@angular/ssr';
import { appConfig } from './app.config';

const config: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes([
    {path: '', renderMode: RenderMode.Prerender},
    {path: 'mentions-legales', renderMode: RenderMode.Prerender},
    {path: 'confidentialite', renderMode: RenderMode.Prerender},
    {path: '404', renderMode: RenderMode.Prerender},
    {path: '**', renderMode: RenderMode.Client}
  ]))]
};

export const serverConfig = mergeApplicationConfig(appConfig, config);
