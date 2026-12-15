import { FormUi } from "../../../../shared/crud/formCrudUi.js";

export class FormNetworkUi extends FormUi{
    constructor(
        form,
        networkCrudState,
        entity,
        handlerSubmit,
        resetForm
    ) {
        super(
            form,
            entity,
            handlerSubmit,
            resetForm,            
        );

        this.networkCrudState = networkCrudState;

        this.selectBranchId = this.form.querySelector('#branch_id');
    }


    resetBranchSelect(){
        this.selectBranchId.innerHTML = '';

        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'Selecione...';

        this.selectBranchId.appendChild(defaultOption)
    }


    populateBranchSelect(selectedBranchId = null) {
        const branches = this.networkCrudState.getBranchList();
        
        this.resetBranchSelect();

        branches.forEach(branch =>{
            const newOption = document.createElement('option');

            newOption.value = branch.id
            newOption.textContent = branch.name;

            if (selectedBranchId !== null && selectedBranchId !== undefined && String(branch.id) === String(selectedBranchId)) {
                newOption.selected = true;
            }
            
            this.selectBranchId.appendChild(newOption);
        });
        if (!selectedBranchId) {
            this.selectBranchId.value = '';
        }
    }

    
    fillForm(networkData = {}) {
        super.fillForm(networkData);

        this.populateBranchSelect(networkData.branch_id ?? null);
    }
}