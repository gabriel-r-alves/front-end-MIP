export class EntityBranch {
    constructor(){
        this.attributesMap = {
            company_id: {
                label: 'Empresa',
                type: 'text',
                visible: false,
                editable: false,
                filterable: false,
                defaultValue: null,
                required: false
            },
            id: {
                label: 'Id',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: false
            },
            type_branch: {
                label: 'Tipo',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'Matriz', 'value':'matriz'},
                    {'text':'Filial', 'value':'filial'}
                ],
                required:true
            },
            name: {
                label: 'Nome',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            address: {
                label: 'Endereço',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: false
            }
        };

        this.attributesList = Object.keys(this.attributesMap);
    }
}