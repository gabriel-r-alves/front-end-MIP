import { FormNetworkUi } from "../ui/formNetworkUi.js";
import { NetworkTableUi} from "../ui/networkTblUi.js";

import { NetworkCrudState } from "../state/networkCrudState.js";

import { EntityNetwork } from "../entity/entityNetwork.js";

import { getAllBranches } from "../../../../api/branchApi.js";
import { getAllNetworks, updateNetwork, insertNetwork } from "../../../../api/networkApi.js"
import { NetworkFilterUi } from "../ui/networkFilterUi.js";


export class CrudNetworkPage {
    constructor(){
        this.filter = document.getElementById('div-filter-crud');
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');

        this.entity = new EntityNetwork();
        
        this.crudState = new NetworkCrudState(this.entity);
        
        this.formUi = new FormNetworkUi(
            this.form,
            this.crudState,
            this.entity,
            this.handlerSubmit,
            this.resetForm
        );
        this.tableUi = new NetworkTableUi(
            this.table,
            this.onEdit,
            this.entity,
        );
        this.filterUi = new NetworkFilterUi(
            this.filter,
            this.entity,
            this.getValuesByField,
            this.addNewFilter,
            this.removeFilter,
        )
    }


    async init() {
        await this.loadData();

        this.formUi.fillForm();

        this.refreshTable();

        this.startAutoUpdate();        
    }


    refreshTable() {
        const networkData = this.crudState.getNetworkSortedList();
        const branchData = this.crudState.getBranchList();

        this.tableUi.render(
            networkData,
            branchData
        );
        
        const filtersAcitve = this.crudState.getFilterList();
        this.filterUi.renderFilterList(filtersAcitve);
    }


    startAutoUpdate() {
        const update = async () => {
            await this.loadData();
            this.refreshTable();

            setTimeout(update, 5 * 60 * 1000);
        };

        setTimeout(update, 5 * 60 * 1000);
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


    onEdit = (network) => {
        this.crudState.setNetwork(network);
        this.formUi.fillForm(network);
    }


    getValuesByField = (field) => {        
        const data = this.crudState.getNetworkSortedList() ?? [];
        const values = data
            .map(network => network[field])
            .filter(value =>
                value !== null &&
                value !== undefined &&
                value !== ''
            );
        
        return [...new Set(values)];
    }


    addNewFilter = (filter) => {
        this.crudState.setNewFilter(filter);
        this.refreshTable();
    }


    removeFilter = (filter) => {
        this.crudState.removeFilter(filter);
        this.refreshTable();
    }
}