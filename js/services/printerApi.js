import { fetchDataApi, postDataApi } from "./api.js";

export async function getAllPrinters(){
    const data = await fetchDataApi('printers/');
    return data.printers
}


export async function postPrinter(printerData) {
    postDataApi('printers/', printerData)
}

