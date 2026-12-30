// guided by CS50 DUCK DEBUGGER
//  for background services
// to collect message from popup and act it on the current web
// function worker(message, sender, senderResponse) {
//     if (message === "activate") {
//         // activation

//         chrome.tabs.sendMessage

//     }

// }
// browser.runtime.onMessage.addListener(worker);


browser.webRequest.onBeforeRequest.addListener(
    function (details) { return { cancel: true }; },
    { urls: ["*://*.doubleclick.net/*"]
        ["*://*.adform.com/*"] 
        ["*://*.magnite.com/*"]
        ["*://*.indexexchange.com/*"]
        ["*://*.openx.com/*"]
        ["*://*.equativ.com/*"]
        ["*://*.adbutler.com/*"]
        ["*://*.kevel.com/*"]
        ["*://*.media.net.com/*"]
        ["*://*.propellerads.com/*"]
        ["*://*.adsterra.com/*"]
        ["*://*.teads.com/*"]

    },
    ["blocking"]
)