const Activate = document.getElementById("Activate");
const Reload = document.getElementById("Reload");
const Disable = document.getElementById("Disable");


Activate.addEventListener(
    "click", async function () {
        await chrome.declarativeNetRequest.updateEnabledRulesets(
            { enableRulesetIds: ["ruleset_1"] }
        )

    }
)

Reload.addEventListener(
    "click", async function () {
        await chrome.declarativeNetRequest.updateEnabledRulesets(
            { disableRulesetIds: ["ruleset_1"] })

        
            await chrome.declarativeNetRequest.updateEnabledRulesets(
                { enableRulesetIds: ["ruleset_1"] })

        }
)

Disable.addEventListener(
    "click", async function () {
        await chrome.declarativeNetRequest.updateEnabledRulesets(
            { disableRulesetIds: ["ruleset_1"] }
        )

    }
) 