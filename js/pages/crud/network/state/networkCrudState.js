export class NetworkCrudState {
    constructor(entity) {
        this.filters = {};

        entity.attributesList.forEach(field => {
            this.filters[field] = [];
        });

        this.network = null;
        this.network_list = null;
        
        this.branch_list = null;
    }


    // Network
    setNetwork(network) {
        this.network = network;
    }

    
    getNetwork() {
        return this.network
    }


    setNetworkList(networks) {
        this.network_list = [];

        networks.forEach((networkByBranchId)=>
            this.network_list.push(
                networkByBranchId.networks
            )
        );
        this.network_list = networks;
    }


    getNetworkList() {
        return this.network_list;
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


    getNetworkSortedList() {
        const networks = this.getNetworkList();

        if (!networks) {
            return [];
        }

        const filteredPrinters = networks.filter(printer => {
            return Object.entries(this.filters).every(([field, filters]) => {

                if (filters.length === 0) {
                    return true;
                }

                const networkValue = String(printer[field] ?? '').toLowerCase();

                // OU entre filtros do mesmo campo
                return filters.some(filter => {
                    const filterValue = String(filter.value).toLowerCase();

                    if (filter.operator === 'igual') {
                        return networkValue === filterValue;
                    }

                    if (filter.operator === 'contem') {
                        return networkValue.includes(filterValue);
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
}