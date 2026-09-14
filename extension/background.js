import { track } from './track.js';

chrome.action.onClicked.addListener((tab) => {
    chrome.sidePanel.open({
        windowId: tab.windowId
    });
});

chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === "install") {
        track("extension_installed");
    }
});