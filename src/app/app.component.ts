import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'angular-extension-boilerplate';

  ngOnInit(): void {
    console.log('Angular Chrome Extension initialized');

    // Example: Listen for chrome storage changes
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.onChanged.addListener((changes, namespace) => {
        console.log('Storage changed:', changes, namespace);
      });
    }
  }
}
