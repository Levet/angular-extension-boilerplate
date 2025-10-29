// Chrome Extension Background Service Worker (Manifest V3)

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Angular Extension installed');

  // Initialize default storage values
  chrome.storage.local.set({
    extensionEnabled: true,
    displayState: false
  });
});

// Listen for action button clicks
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension action clicked', tab);

  // Toggle display state
  chrome.storage.local.get(['displayState'], (result) => {
    const newState = !result.displayState;

    chrome.storage.local.set({ displayState: newState }, () => {
      console.log('Display state toggled to:', newState);

      // Send message to content script to toggle visibility
      chrome.tabs.sendMessage(tab.id, {
        action: 'toggleDisplay',
        displayState: newState
      });
    });
  });
});

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);

  if (request.action === 'getData') {
    // Example: Fetch data from storage and send back
    chrome.storage.local.get(null, (items) => {
      sendResponse({ success: true, data: items });
    });
    return true; // Keep message channel open for async response
  }

  if (request.action === 'saveData') {
    // Example: Save data to storage
    chrome.storage.local.set(request.data, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Listen for tab updates (optional - useful for URL-specific extensions)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('Tab updated:', tab.url);

    // You can store the current URL or perform actions based on it
    chrome.storage.local.set({ currentUrl: tab.url });
  }
});

// Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  console.log('Storage changed:', changes, namespace);

  // You can react to storage changes here
  for (let [key, { oldValue, newValue }] of Object.entries(changes)) {
    console.log(`Storage key "${key}" in "${namespace}" changed from "${oldValue}" to "${newValue}"`);
  }
});
