/**
 * Example interface for Chrome storage data
 */
export interface ChromeStorageData {
  userId?: string;
  token?: string;
  settings?: {
    theme?: 'light' | 'dark';
    notifications?: boolean;
  };
}

/**
 * Helper function to get data from Chrome storage
 */
export function getChromeStorage<T>(key: string): Promise<T | undefined> {
  return new Promise((resolve) => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.get([key], (result) => {
        resolve(result[key] as T);
      });
    } else {
      resolve(undefined);
    }
  });
}

/**
 * Helper function to set data in Chrome storage
 */
export function setChromeStorage<T>(key: string, value: T): Promise<void> {
  return new Promise((resolve) => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ [key]: value }, () => {
        resolve();
      });
    } else {
      resolve();
    }
  });
}
