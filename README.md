# Angular Chrome Extension Boilerplate

A boilerplate for building Chrome extensions with Angular 14 and Manifest V3.

## Features

- Angular 14 framework
- Chrome Extension Manifest V3 compliant
- TypeScript support with strict mode
- Chrome API types included
- SCSS styling support
- Content script architecture
- Background service worker
- Chrome storage integration
- Build scripts for production and development
- Environment-based configuration (local, staging, production)

## Project Structure

```
angular-extension-boilerplate/
├── src/                          # Angular application source
│   ├── app/                      # Main Angular application
│   │   ├── app.component.*       # Root component
│   │   └── app.module.ts         # Root module
│   ├── components/               # Shared components
│   ├── core/                     # Core services and modules
│   │   ├── core.module.ts
│   │   └── api.service.ts
│   ├── environments/             # Environment configurations
│   │   ├── environment.ts        # Local (default)
│   │   ├── environment.staging.ts
│   │   └── environment.prod.ts
│   ├── types/                    # TypeScript interfaces
│   ├── assets/                   # Static assets
│   ├── main.ts                   # Application entry point
│   ├── polyfills.ts              # Browser polyfills
│   ├── styles.scss               # Global styles
│   └── index.html                # Main HTML template
├── extension/                    # Chrome extension package
│   ├── manifest.json             # Extension manifest (MV3)
│   ├── background.js             # Service worker
│   └── icon-*.png                # Extension icons (to be added)
├── dist/                         # Build output
├── angular.json                  # Angular CLI configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Chrome browser

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create extension icons:**
   Place your icon files in the `extension/` directory:
   - `icon-16.png` (16x16)
   - `icon-32.png` (32x32)
   - `icon-48.png` (48x48)
   - `icon-128.png` (128x128)

   You can use tools like [favicon-generator.org](https://www.favicon-generator.org/) to create these.

## Development

### Local Development Server

Run the Angular development server:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any source files.

### Building the Extension

#### Development Build
```bash
npm run build-dev
```

#### Production Build
```bash
npm run build-prod
```

#### Build and Copy to Extension Folder
```bash
npm run pub:build
```

This command:
1. Builds the Angular app in production mode
2. Copies the compiled files to the `extension/` directory

## Loading the Extension in Chrome

1. Build the extension:
   ```bash
   npm run pub:build
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" (toggle in the top right)

4. Click "Load unpacked"

5. Select the `extension/` directory from this project

6. The extension should now appear in your extensions list and toolbar

## Configuration

### Environment Variables

Update the environment files in `src/environments/` to configure your API endpoints:

- `environment.ts` - Local development
- `environment.staging.ts` - Staging environment
- `environment.prod.ts` - Production environment

### Manifest Configuration

Edit `extension/manifest.json` to:
- Change the extension name and description
- Modify permissions
- Update content script match patterns
- Configure host permissions

### Content Scripts

By default, the extension injects content scripts on all URLs (`<all_urls>`). To target specific sites:

1. Open `extension/manifest.json`
2. Modify the `matches` array in `content_scripts`:
   ```json
   "matches": ["*://*.example.com/*"]
   ```

## Chrome Storage API

The boilerplate includes helper functions for Chrome storage in `src/types/chrome-storage.interface.ts`:

```typescript
import { getChromeStorage, setChromeStorage } from './types/chrome-storage.interface';

// Get data
const token = await getChromeStorage<string>('token');

// Set data
await setChromeStorage('token', 'your-token-value');
```

## Background Service Worker

The background service worker (`extension/background.js`) handles:
- Extension installation
- Action button clicks
- Message passing between content scripts and background
- Storage change listeners
- Tab update monitoring

## Testing

Run unit tests:

```bash
npm test
```

## Build Scripts

- `npm start` - Start development server
- `npm run build` - Build the project
- `npm run build-dev` - Build for development environment
- `npm run build-prod` - Build for production environment
- `npm run pub:build` - Build and copy files to extension directory
- `npm test` - Run tests

## Customization

### Adding Components

1. Create component:
   ```bash
   ng generate component components/my-component
   ```

2. Add to `src/components/components.module.ts`

### Adding Services

1. Create service:
   ```bash
   ng generate service core/my-service
   ```

2. The service will be available throughout the app via dependency injection

### Styling

- Global styles: `src/styles.scss`
- Component styles: `src/app/**/*.component.scss`

## Common Issues

### Extension Not Loading
- Ensure you ran `npm run pub:build` before loading
- Check that all required icon files exist
- Check the Chrome extension console for errors

### Content Script Not Injecting
- Verify the `matches` pattern in `manifest.json`
- Check that the URL matches your pattern
- Look for errors in the browser console

### Chrome API Not Available
- Ensure `@types/chrome` is installed
- Check that Chrome APIs are used only in browser context (not during ng serve)

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Chrome API Reference](https://developer.chrome.com/docs/extensions/reference/)

## License

MIT
