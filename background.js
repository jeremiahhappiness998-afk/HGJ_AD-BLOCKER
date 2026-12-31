// guided by CS50 DUCK DEBUGGER
//  for background services
// to collect message from popup and act it on the current web
// function worker(message, sender, senderResponse) {
//     if (message === "activate") {
//         // activation

//         chrome.tabs.sendMessage

//     }

// }
// chrome.runtime.onMessage.addListener(worker);


chrome.declarativeNetRequest.onBeforeRequest.addListener(
    function (details) { return { cancel: true }; },
    { urls: ["*://*.doubleclick.net/*",
        "*://*.adform.com/*",
        "*://*.magnite.com/*",
        "*://*.indexexchange.com/*",
        "*://*.equativ.com/*",
        "*://*.adbutler.com/*",
        "*://*.kevel.com/*",
        "*://*.media.net/*",
        "*://*.propellerads.com/*",
        "*://*.adsterra.com/*",
        "*://*.teads.com/*",
        "*://*.dsp.cppl.com.ng/*",
        "*://*.adsensecustomsearchads.com/*",
        "*://*.syndicatedsearch.goog/*",
        "*://*.youradChoices.com/*"]
        // ["*://*.dsp.cppl.com.ng/*"]
        
        

    },
    ["blocking"]
)