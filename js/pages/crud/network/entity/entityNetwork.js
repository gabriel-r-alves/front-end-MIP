export class  EntityNetwork {
    constructor(){
        this.attributesMap = {
            id: {
                label: 'Id',
                type: 'input',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: null,
                required: false
            },
            branch_id: {
                label: 'Id Filial',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },            
            ip_version: {
                label: 'Tipo',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'Ipv4', 'value':'ipv4'},
                    {'text':'Ipv6', 'value':'ipv6'}
                ],
                required:true
            },
            description: {
                label: 'Descrição',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            collector_type: {
                label: 'Tipo de coletor',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'Coleta ICMP (só ping sem dados)', 'value':'ping'},
                    {'text':'Sgd', 'value':'sgd'},
                    {'text':'snmp', 'value':'snmp'}
                ],
                required:true
            },
            start_readable: {
                label: 'Início da Faixa',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            }
            ,end_readable: {
                label: 'Fim da Faixa',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
        };

        this.attributesList = Object.keys(this.attributesMap);
    }
}