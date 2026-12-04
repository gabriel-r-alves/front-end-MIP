import { BranchFormUi } from "../../../ui/branch/formBranchUi.js";
import { BranchTableUi } from "../../../ui/branch/branchTblUi.js";
import { BranchCrudState } from '../../../models/state/branchCrudState.js'
import { getAllBranches, postBranch, updateBranch } from '../services/branchApi.js';

export class CrudBranchPage {
    constructor() {
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');

        this.crudState = new BranchCrudState();

        this.formUi = new BranchFormUi(
            this.form,
            this.handlerSubmit,
            this.resetForm
        );
        this.tableUi = new  BranchTableUi(
            this.table,
            this.editBranch
        );
    }

    
    async init() {
        await this.loadData();

        this.formUi.fillForm();

        this.refreshTable();

        this.startAutoUpdate();
    }

    
    refreshTable(){
        const data = this.crudState.getBranchList();
        this.tableUi.render(data);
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

        this.branchCrudState.setBranchList(branchesData);
    }


    handlerSubmit = async (branchData) => {
        const branch = this.branchCrudState.getBranch();
        
        if (branch) {
            await updateBranch(
                branch.id,
                branchData
            );
        } else {
            await postBranch(branchData);
        }

        this.branchCrudState.branch = null; // futuramente criar um clear branch

        await this.loadData();
    }


    resetForm = () => {
        this.branchCrudState.branch = null;
        this.formUi.clear();
    }


    editBranch = async (branch) => {
        this.branchCrudState.setBranch(branch);
        this.formUi.fillForm(branch);
    }
}