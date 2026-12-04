import { fetchDataApi, postDataApi, patchDataApi } from "./api.js";

export async function getAllBranches() {
    const data = await fetchDataApi('branches');
    return data.branches
}


export async function getBranchById(branchId) {
    const data = await fetchDataApi(`branches/${branchId}`);
    return data
}


export async function getBranchNetworks(branchId) {
    const data = await fetchDataApi(`branches/${branchId}/networks`);
    return data.networks
}


export async function postBranch(branchData) {
    postDataApi('branches/', branchData)
}


export async function updateBranch(branchId, branchData) {
    return await patchDataApi(`branches/${branchId}`, branchData);
}


export async function deleteNetwork(branchId) {
    return await deleteDataApi(`branches/${branchId}/`);
}

