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


export async function updateNetwork(network_id, networkData) {
    return await patchDataApi(`networks/${network_id}`, networkData);
}

export async function deleteNetwork(network_id) {
    return await deleteDataApi(`networks/${network_id}/`);
}