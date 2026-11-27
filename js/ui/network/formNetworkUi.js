export class FormNetworkUi {
    constructor(
        form,
        networkCrudState,
        handlerSubmit,
        resetForm
    ) {
    this.form = form;

    this.networkCrudState = networkCrudState;
    this.handlerSubmit = handlerSubmit;
    this.resetForm = resetForm;

    this.btnCancel = document.getElementById('btn-form-cancel');

    this.selectBranchId = this.form.querySelector('#branch_id');
    this.selectIpVersion = this.form.querySelector('#ip_version');
    this.selectCollectorType = this.form.querySelector('#collector_type');

    this.inputDescription = this.form.querySelector('#description');
    this.inputIpStart = this.form.querySelector('#ip_start');
    this.inputIpEnd = this.form.querySelector('#ip_end');

    this.setupEvents();
    }


    setupEvents() {
        this.form.addEventListener(
            'submit', async(event)=>{
                event.preventDefault();

                const formData = new FormData(this.form);
                const network = Object.fromEntries(formData.entries());

                await this.handlerSubmit(network);
            }
        );

        this.btnCancel.addEventListener(
            'click', async(event)=>{
                event.preventDefault();

                this.resetForm();
            }
        )
    }


    resetBranchSelect(){
        this.selectBranchId.innerHTML = '';

        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'Selecione uma filial';

        this.selectBranchId.appendChild(defaultOption)
    }


    populateBranchSelect(selectedBranchId = null) {
        const branches = this.networkCrudState.getBranchList();
        
        this.selectBranchId.querySelectorAll('option:not([value=""])').forEach((opt) => opt.remove());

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
        this.populateBranchSelect(networkData.branch_id ?? null);

       if (this.selectIpVersion) {
            this.selectIpVersion.value = networkData.ip_version ?? 'ipv4';
        }

        if (this.selectCollectorType) {
            this.selectCollectorType.value = networkData.collector_type ?? 'ping';
        }

        if (this.inputDescription) {
            this.inputDescription.value = networkData.description ?? '';
        }

        if (this.inputIpStart) {
            this.inputIpStart.value = networkData.start_readable ?? '';
        }

        if (this.inputIpEnd) {
            this.inputIpEnd.value = networkData.end_readable ?? '';
        }
    }


    clear() {
        this.form.reset();
        this.fillForm();
    }
}