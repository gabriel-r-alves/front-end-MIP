export class PrinterCrudState {
    constructor(entity) {
        this.filters = {};

        entity.attributesList.forEach(field => {
            this.filters[field] = [];
        });
        
        // filter struct
        // {'fieldA': [value, value, value]}

        this.printer = null;
        this.printer_list = null;

        this.branch_list = null;

        this.networksByBranchId = null;
    }


    // Printer
    setPrinter(printer){
        this.printer = printer;
    }


    setPrinterList(printer_list){
        this.printer_list = printer_list;
    }


    getPrinter(){
        return this.printer;
    }


    getPrinterList(){
        return this.printer_list;
    }


    // Filter
    setNewFilter(filter) {
        const filtersByField = this.filters[filter.field];

        if (!filtersByField) {
            throw new Error(`Campo de filtro inválido: ${filter.field}`);
        }

        const exists = filtersByField.some(item =>
            item.operator === filter.operator &&
            item.value === filter.value
        );

        if (!exists) {
            filtersByField.push({
                operator: filter.operator,
                value: filter.value
            });
        }
    }


    removeFilter(filter) {
        const filtersByField = this.filters[filter.field];

        if (!filtersByField) {
            throw new Error(`Campo de filtro inválido: ${filter.field}`);
        }

        const index = filtersByField.findIndex(item =>
            item.operator === filter.operator &&
            item.value === filter.value
        );

        if (index !== -1) {
            filtersByField.splice(index, 1);
        }
    }


    getFilterList() {
        return this.filters;
    }


    getPrinterSortedList() {
        const printers = this.getPrinterList();
        console.log(printers)

        if (!printers) {
            return [];
        }

        const filteredPrinters = printers.filter(printer => {
            return Object.entries(this.filters).every(([field, filters]) => {

                if (filters.length === 0) {
                    return true;
                }

                const printerValue = String(printer[field] ?? '').toLowerCase();

                // OU entre filtros do mesmo campo
                return filters.some(filter => {
                    const filterValue = String(filter.value).toLowerCase();

                    if (filter.operator === 'igual') {
                        return printerValue === filterValue;
                    }

                    if (filter.operator === 'contem') {
                        return printerValue.includes(filterValue);
                    }

                    return false;
                });
            });
        });
        return filteredPrinters;
    }
    
    // Branch
    setBranchList(branches) {
        this.branch_list = branches;
    }

    
    getBranchList() {
        return this.branch_list;
    }
    
    
    // Netowrk
    getNetworks() {
        return this.networksByBranchId;
    }


    setNetworkList(networks) {
        this.networksByBranchId = networks;
    }
}