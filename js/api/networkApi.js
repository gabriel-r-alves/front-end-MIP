import { fetchDataApi, postDataApi, patchDataApi } from "./api.js";

export async function getAllNetworks() {
    const data = await fetchDataApi('networks/');
        return data?.networks_by_branch_id || [];
}

export async function getNetworkById(network_id) {
    const data = await fetchDataApi(`networks/${network_id}`);
    return data;
}


export async function insertNetwork(networkData) {
    return await postDataApi('networks/', networkData);
}


export async function updateNetwork(networkId, networkData) {
    return await patchDataApi(`networks/${networkId}`, networkData);
}


export async function deleteNetwork(networkId) {
    return await deleteDataApi(`networks/${networkId}/`);
}