var API_URL = "https://api.asolve.me";

export async function track(event) {
    try {
        const result = await chrome.storage.local.get(["Access_token"]);
        const token = result.Access_token;
        if (!token) return;
        fetch(API_URL + "/events", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ event: event })
        }).catch(() => {});
    } catch (e) {}
}