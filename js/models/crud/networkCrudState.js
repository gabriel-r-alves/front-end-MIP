export class NetworkCrudState {
    constructor() {
        this.network = {};
        this.network_list = []
        this.branch_list = [];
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