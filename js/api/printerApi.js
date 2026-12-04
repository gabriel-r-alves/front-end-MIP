import { fetchDataApi, postDataApi, patchDataApi } from "./api.js";

export async function getAllPrinters(){
    const data = await fetchDataApi('printers/');
    return data?.printers || [];
}


export async function getPrinterBySerial(printerSerial) {
    const data = await fetchDataApi(`printers/${printerSerial}`);
    return data;
}


export async function insertPrinter(printerData) {
    postDataApi('printers/', printerData)
}


export async function updatePrinter(printerSerial, printerData) {
    return await patchDataApi(`printers/${printerSerial}`, printerData);
}


export async function deletePrinter(printerSerial) {
    return await deleteDataApi(`printers/${printerSerial}/`);
}

