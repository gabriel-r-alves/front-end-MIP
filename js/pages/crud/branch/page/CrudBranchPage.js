import { BranchFormUi } from '../ui/formBranchUi.js';
import { BranchTableUi } from '../ui/tblBranchUi.js';
import { BranchFilterUi } from '../ui/branchFilterUi.js'; 

import { BranchCrudState } from '../state/branchCrudState.js'

import { EntityBranch } from '../entity/entityBranch.js'

import { getAllBranches, postBranch, updateBranch } from '../../../../api/branchApi.js';

export class CrudBranchPage {
    constructor() {
        this.filter = document.getElementById('div-filter-crud');
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');
        
        this.entity = new EntityBranch();

        this.crudState = new BranchCrudState(this.entity);

        this.formUi = new BranchFormUi(
            this.form,
            this.entity,
            this.handlerSubmit,
            this.resetForm
        );

        this.tableUi = new BranchTableUi(
            this.table,
            this.entity,
            this.onEdit,
        );

        this.filterUi = new BranchFilterUi(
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

    
    refreshTable(){
        const data = this.crudState.getBranchSortedList();
        this.tableUi.render(data);

        const filtersAcitve = this.crudState.getFilterList();
        this.filterUi.renderFilterList(filtersAcitve);
    }


    startAutoUpdate() {
        const update = async () => {
            await this.loadData();

            setTimeout(
                update,
                5 * 60 * 1000
            );
        };

        setTimeout(
            update,
            5 * 60 * 1000
        );
    }


    async loadData(){
        const branchesData = await getAllBranches();

        if (branchesData.length == 0) {
            throw new Error('Lista de Branches vazia!');
        }

        this.crudState.setBranchList(branchesData);
    }


    handlerSubmit = async (branchData) => {
        const branch = this.crudState.getBranch();
        
        if (branch) {
            await updateBranch(
                branch.id,
                branchData
            );
        } else {
            await postBranch(branchData);
        }

        this.crudState.branch = null; // futuramente criar um clear branch

        await this.loadData();
    }


    resetForm = () => {
        this.crudState.branch = null;
        this.formUi.clear();
    }


    onEdit = (branch) => {
        this.crudState.setBranch(branch);
        this.formUi.fillForm(branch);
    }


    getValuesByField = (field) => {
        const data = this.crudState.getBranchSortedList() ?? [];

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