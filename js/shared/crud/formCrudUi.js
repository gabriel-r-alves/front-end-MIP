export class FormUi {
    constructor(
        form,
        entity,
        handlerSubmit,
        resetForm
    ) {
        this.form = form;
        this.entity = entity;

        this.formFields = [];

        this.handlerSubmit = handlerSubmit;
        this.resetForm = resetForm;
        
        this.renderForm();
        this.setupBaseEvents();
    }
    
    
    setupBaseEvents() {
        this.form.addEventListener(
            'submit', async(event)=>{
                event.preventDefault();
        
                const formData = new FormData(this.form);
        
                const data = Object.fromEntries(formData.entries());
                data.company_id = '1'
                
                await this.handlerSubmit(data);
                this.resetForm();
            }
        );
    }


    createFormlabel(attributeKey, attribute){
        const label = document.createElement('label');
        label.htmlFor = attributeKey;
        label.textContent = `${attribute.label}: `;

        return label;
    }


    createFormInput(attributeKey, attribute){
        const input = document.createElement('input');
        input.id = attributeKey;
        input.name = attributeKey;
        input.disabled = !attribute.editable;
        input.value = attribute.defaultValue;
        input.required = attribute.required;

        return input;
    }

    
    createFormSelect(attributeKey, attribute){
        const select = document.createElement('select');
        select.id = attributeKey;
        select.name = attributeKey;
        select.disabled = !attribute.editable;
        select.required = attribute.required;

        const option = document.createElement('option');
        option.textContent = 'Selecione...';
        option.value = '';

        select.appendChild(option);

        if (attribute.defaultValue !== null){
            attribute.defaultValue.forEach(value =>{
                const option = document.createElement('option');
                option.textContent = value.text;
                option.value = value.value;

                select.appendChild(option);
            });
        }

        return select;
    }


    renderForm() {
        const attributesList = this.entity.attributesList;
        const attributesMap = this.entity.attributesMap;
        
        attributesList.forEach(attribute => {
            let attributeValue = attributesMap[attribute]

            if (attributeValue.visible){
                const divField = document.createElement('div');
                divField.classList.add('form-field-crud');
                this.form.appendChild(divField);

                let field = this.createFormlabel(attribute, attributeValue);
                divField.appendChild(field);

                if (attributeValue.type === 'input'){
                    let input = this.createFormInput(attribute, attributeValue);
                    this.formFields.push(input)
                    divField.appendChild(input);
                }
                else if (attributeValue.type == 'select') {
                    let select = this.createFormSelect(attribute, attributeValue);
                    this.formFields.push(select);
                    divField.appendChild(select);
                }
            }
        });

        const buttonSubmit = document.createElement('button');
        buttonSubmit.type = 'submit';
        buttonSubmit.value = 'Submit';
        buttonSubmit.id = 'btn-form-submit';
        buttonSubmit.textContent = 'Enviar';

        this.form.appendChild(buttonSubmit);

        const buttonCancel = document.createElement('button');
        buttonCancel.type = 'button';
        buttonCancel.id = 'btn-form-cancel';
        buttonCancel.textContent = 'Cancelar';
        buttonCancel.addEventListener(
            'click', async(event)=>{
                event.preventDefault();
                this.resetForm();
            }
        )

        this.form.appendChild(buttonCancel);
        
        const buttonExclude = document.createElement('button');
        buttonExclude.type = 'button';
        buttonExclude.id = 'btn-form-exculde';
        buttonExclude.textContent = 'Excluir';

        this.form.appendChild(buttonExclude);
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

