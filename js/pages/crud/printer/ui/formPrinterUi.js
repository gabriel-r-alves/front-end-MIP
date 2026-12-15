import { FormUi } from "../../../../shared/crud/formCrudUi.js"

export class FormPrinterUi extends FormUi{
    constructor(
        form,
        printerFormState,
        handlerSubmit,
        resetForm,
        entity
    ) {
        super(
            form,
            entity,
            handlerSubmit,
            resetForm
        );

        this.crudState = printerFormState;

        this.selectBranchNative = form.querySelector('#branch_native_id');
        this.selectBranchCurrent = form.querySelector('#branch_current_id');
        this.selectNetwork = form.querySelector('#network_id');

        this.setupEvents();        
    }

    
    setupEvents() {
        this.selectBranchCurrent.addEventListener('change',(event)=> {
            this.populateNetworkSelect(event.currentTarget.value);
        });
    }


    resetBranchSelect() {
        this.selectBranchNative.options.length = 0;
        this.selectBranchCurrent.options.length = 0;

        const defaultOption = new Option('Selecione...', '');
        this.selectBranchNative.appendChild(defaultOption);
        this.selectBranchCurrent.appendChild(defaultOption.cloneNode(true));
    }


    populateBranchSelect() {
        this.resetBranchSelect();

        const branches = this.crudState.getBranchList();

        branches.forEach(branch => {
            const newOption = new Option(`${branch.id} ${branch.name}`);
            newOption.value = branch.id;

            this.selectBranchNative.appendChild(newOption);
            this.selectBranchCurrent.appendChild(newOption.cloneNode(true));
        });
    }


    resetNetworkSelect(){
        this.selectNetwork.options.length = 0;

        const defaultOption = new Option('Selecione...', '');
        this.selectNetwork.appendChild(defaultOption);
    }


    populateNetworkSelect(branch_id) {
        this.resetNetworkSelect();

        const networks = this.crudState.getNetworks();

        const branchNetworks = networks
            .filter(network => network.branch_id === parseInt(branch_id))
            .flatMap(branch => branch.networks);

        if (branchNetworks.length === 0) {
            return;
        }

        branchNetworks.forEach(network => {
            const newOption = document.createElement('option');

            newOption.value = network.id;
            newOption.textContent = network.description;

            this.selectNetwork.appendChild(newOption);
        });
    }
    

    fillForm(object={}){
        super.fillForm(object);

        this.populateBranchSelect();

        if (object.branch_current_id) {
            this.selectBranchNative.value = object.branch_current_id;
            this.selectBranchCurrent.value = object.branch_current_id;
            this.populateNetworkSelect(object.branch_current_id);
            
            if (object.network_id) {
                this.selectNetwork.value = object.network_id;
            }
        }
    }
}