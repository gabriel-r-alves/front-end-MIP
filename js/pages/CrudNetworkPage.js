import { FormNetworkUi } from "../ui/network/formNetworkUi.js";
import { NetworkTableUi} from "../ui/network/networkTblUi.js";
import { NetworkCrudState } from "../models/crud/networkCrudState.js";
import { getAllBranches } from "../services/branchApi.js";
import { getAllNetworks, updateNetwork } from "../services/networkApi.js"


export class CrudNetworkPage {
    constructor(){
        this.form = document.getElementById('form-crud-network');
        this.table = document.getElementById('tbl-network');

        this.networkCrudState = new NetworkCrudState();
        
        this.formUi = new FormNetworkUi(
            this.form,
            this.networkCrudState,
            this.handlerSubmit,
            this.resetForm
        );
        this.tableUi = new NetworkTableUi(
            this.table,
            this.editNetwork
        );
    }


    async init() {
        await this.loadData();
        const network_data = this.networkCrudState.getNetworkList();
        
        const network_list = network_data.flatMap(
            branch => branch.networks
        );

        this.tableUi.render(
            network_list,
            this.networkCrudState.getBranchList()
        );
    }


    async loadData() {
        const branchesData = await getAllBranches();
        
        if (branchesData.length == 0) {
            throw new Error('Lista de Branches vazia!');
        }

        this.networkCrudState.setBranchList(branchesData);
        this.formUi.fillForm();

        const networksData = await getAllNetworks();

        if (networksData.length == 0) {
            throw new Error('Lista de Networks vazia!');
        }

        this.networkCrudState.setNetworkList(networksData);        
    }

    
    resetForm = () => {
        this.networkCrudState.network = null;
        this.formUi.clear();
    }


    handlerSubmit = async (networkData) => {
        if (this.networkCrudState.network) {
            await updateNetwork(
                this.networkCrudState.network.id,
                networkData
            );
        } else {
            await postNetwork(
                networkData
            )
        }

        this.networkCrudState.network = null;

        await this.loadData();
    }


    editNetwork = (network) => {
        this.networkCrudState.network = network;
        this.formUi.fillForm(network);
    }
}