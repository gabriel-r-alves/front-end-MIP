export class NetworkCrudState {
    constructor() {
        this.network = null;
        this.network_list = null;
        this.branch_list = null;
    }

    setNetwork(network) {
        this.network = network;
    }


    setNetworkList(networks) {
        this.network_list = networks;
    }


    setBranchList(branches) {
        this.branch_list = branches;
    }

    
    getNetwork() {
        return this.network
    }


    getNetworkList() {
        return this.network_list;
    }


    getBranchList() {
        return this.branch_list;
    }
}