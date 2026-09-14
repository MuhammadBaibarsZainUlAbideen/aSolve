import {sending_Refresh_token} from "./Refrsh_token.js"
let resultDiv = document.getElementById("result");
export async function getStoredCrumbs(){
    let result = await chrome.storage.local.get(["Access_token"]);
    let access_token = result.Access_token;


    
    let data = await getCrumbs(access_token)



   
    if (data.reason === "token_expired") {
        access_token = await sending_Refresh_token("True");

        if (access_token) {
            data = await getCrumbs(access_token); 
        } else {
            resultDiv.innerText = "Something Went Wrong Contact Support"
            return
        }
    }

    if (data.Status === "True") {
        return data.Crumbs
    }



}

async function getCrumbs(access_token){
    let data =  await fetch(API_URL + "/crumbs",{
        method:"POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${access_token}`
        }

    })
    let dataJsonConversion = await data.json()
    return dataJsonConversion

}

export async function getCrumbCount() {
    let result = await chrome.storage.local.get(["Access_token"]);
    let access_token = result.Access_token;
    if (!access_token) return null;

    let data = await getCount(access_token);

    if (data.reason === "token_expired") {
        access_token = await sending_Refresh_token("True");
        if (access_token) {
            data = await getCount(access_token);
        } else {
            return null;
        }
    }

    if (typeof data.Count === "number") {
        return data.Count;
    }
    return null;
}

async function getCount(access_token){
    let data = await fetch(API_URL + "/crumbs/count", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${access_token}`
        }
    });
    return data.json();
}
