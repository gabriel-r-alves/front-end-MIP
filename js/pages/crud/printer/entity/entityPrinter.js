export class  EntityPrinter {
    constructor(){
        this.attributesMap = {
            num_serial: {
                label: 'N° de série',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            branch_native_id: {
                label: 'Filial Nativa',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            branch_current_id: {
                label: 'Filial Atual',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            network_id: {
                label: 'Rede de varredura',
                type: 'select',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: null,
                required: false
            },
            model: {
                label: 'Modelo',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: false
            },
            printer_type: {
                label: 'Tipo de Impressora',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'Laser', 'value':'laser'},
                    {'text':'Térmica', 'value':'termica'},
                ],
                required:true
            },
            position: {
                label: 'Posição',
                type: 'select',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: null,
                required: false
            },
            ip: {
                label: 'IP',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: true
            },
            connection_type: {
                label: 'Tipo de Conexão',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'IP', 'value':'ip'},
                    {'text':'USB', 'value':'usb'},
                ],
                required: true
            },
            status: {
                label: 'Status',
                type: 'input',
                visible: true,
                editable: false,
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
                    {'text':'Coleta Manual','value':'manual'},
                    {'text':'Coleta ICMP (só ping sem dados)', 'value':'ping'},
                    {'text':'Sgd', 'value':'sgd'},
                    {'text':'snmp', 'value':'snmp'}
                ],
                required:true
            },
            counter: {
                label: 'Contador',
                type: 'input',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: '0',
                required: true
            },
            printer_function: {
                label: 'Função',
                type: 'select',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: [
                    {'text':'Operacional', 'value': 'operacional'},
                    {'text':'Backup', 'value': 'backup'},
                ],
                required: true
            },
            last_modify: {
                label: 'Ultima Alteração',
                type: 'input',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: null,
                required: true
            },
            info_additional: {
                label: 'Detalhes',
                type: 'input',
                visible: true,
                editable: true,
                filterable: true,
                defaultValue: null,
                required: false
            },
            active: {
                label: 'Ativo',
                type: 'select',
                visible: true,
                editable: false,
                filterable: true,
                defaultValue: [
                    {'text': 'Ativo', 'value': 'true'},
                    {'text': 'Destivado', 'value': 'false'}
                ],
                required: true
            }
        };

        this.attributesList = Object.keys(this.attributesMap);
    }
}