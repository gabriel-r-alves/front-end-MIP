import { fetchDataApi, postDataApi } from "./api.js";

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

