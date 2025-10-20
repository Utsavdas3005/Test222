/******/ (() => { // webpackBootstrap
/*!**************************************!*\
  !*** ./src/background/background.js ***!
  \**************************************/
var originatingUrl = '';
chrome.action.onClicked.addListener(function (tab) {
  if (tab) {
    originatingUrl = tab.url;
  }
  chrome.tabs.create({
    url: chrome.runtime.getURL('index.html')
  });
});
function getOriginatingUrl() {
  return originatingUrl;
}
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === 'getOriginatingUrl') {
    sendResponse({
      originatingUrl: getOriginatingUrl()
    });
  }
});
/******/ })()
;
//# sourceMappingURL=background.js.map