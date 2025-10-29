import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// Check if app-root exists, create it if it doesn't (for content script injection)
if (!document.querySelector('app-root')) {
  const appRoot = document.createElement('app-root');
  document.body.appendChild(appRoot);
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
