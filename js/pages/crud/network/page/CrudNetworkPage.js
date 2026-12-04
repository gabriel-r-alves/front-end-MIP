import { FormNetworkUi } from "../ui/network/formNetworkUi.js";
import { NetworkTableUi} from "../ui/network/networkTblUi.js";
import { NetworkCrudState } from "../state/networkCrudState.js";
import { getAllBranches } from "../services/branchApi.js";
import { getAllNetworks, updateNetwork, insertNetwork } from "../services/networkApi.js"


export class CrudNetworkPage {
    constructor(){
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');

        this.crudState = new NetworkCrudState();
        
        this.formUi = new FormNetworkUi(
            this.form,
            this.crudState,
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
        const networkData = this.crudState.getNetworkList();
        const branchData = this.crudState.getBranchList();
        
        const network_list = networkData.flatMap(
            branch => branch.networks
        );

        this.tableUi.render(
            network_list,
            branchData
        );
    }


    async loadData() {
        const branchesData = await getAllBranches();
        
        if (branchesData.length == 0) {
            throw new Error('Lista de Branches vazia!');
        }

        this.crudState.setBranchList(branchesData);
        this.formUi.fillForm();

        const networksData = await getAllNetworks();

        if (networksData.length == 0) {
            throw new Error('Lista de Networks vazia!');
        }

        this.crudState.setNetworkList(networksData);        
    }

    
    resetForm = () => {
        this.crudState.network = null;
        this.formUi.clear();
    }


    handlerSubmit = async (networkData) => {
        const network = this.crudState.getNetwork();
        
        if (network) {
            await updateNetwork(
                network.id,
                networkData
            );
        } else {
            await insertNetwork(networkData);
        }

        this.crudState.network = null; // futuramente criar um clear network

        await this.loadData();
    }


    editNetwork = (network) => {
        this.crudState.setNetwork(network);
        this.formUi.fillForm(network);
    }
}