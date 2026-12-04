export class EntityBranch {
    constructor(branchDataApi){
        this.data = branchDataApi;

        this.attributesMap = {
            company_id: {
                label: 'Empresa',
                type: 'text',
                visible: false,
                editable: false,
                filterable: false
            },
            id: {
                label: 'Id',
                type: 'text',
                visible: true,
                editable: false,
                filterable: true
            },
            type_branch: {
                label: 'Tipo',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true
            },
            name: {
                label: 'Nome',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true
            },
            address: {
                label: 'Endereço',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true
            }
        };

        this.attributesList = Object.keys(this.attributesMap);
    }
}