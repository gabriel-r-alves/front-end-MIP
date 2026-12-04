export class FormUi {
    constructor(
        form,
        handlerSubmit,
        resetForm
    ) {
        this.form = form;
        this.formFields = [];

        this.handlerSubmit = handlerSubmit;
        this.resetForm = resetForm;
        
        this.btnCancel = document.getElementById('btn-form-cancel');
        
        this.setupBaseEvents();
        this.getFormFields();
    }
    
    
    setupBaseEvents() {
        this.form.addEventListener(
            'submit', async(event)=>{
                event.preventDefault();
        
                const formData = new FormData(this.form);
        
                const data = Object.fromEntries(formData.entries());
                data.company_id = '1' // temporariamente, irá obter do login
                
                await this.handlerSubmit(data);
            }
        );

        this.btnCancel.addEventListener(
            'click', async(event)=>{
                event.preventDefault();
                this.resetForm();
            }
        )
    }


    getFormFields() {
        const fields = this.form.querySelectorAll('input, select');
        this.formFields = [...fields];
    }

    
    fillForm(object={}){
        this.formFields.forEach(field =>{
            field.value = object[field.id] ?? '';
        });
    }


    clear() {
        this.form.reset();
        this.fillForm();
    }
}

