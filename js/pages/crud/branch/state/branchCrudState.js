export class BranchCrudState {
    constructor(entity){
        this.filters = {};

        entity.attributesList.forEach(field => {
            this.filters[field] = [];
        });

        this.branch = null;
        this.branch_list = null;
    }

    // Branch
    setBranch(branch){
        this.branch = branch
    }


    getBranch(){
        return this.branch
    }

    setBranchList(branches) {
        this.branch_list = branches;
    }

    getBranchList() {
        return this.branch_list;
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


    getBranchSortedList() {
        const branches = this.getBranchList();

        if (!branches) {
            return [];
        }

        const filteredPrinters = branches.filter(printer => {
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

}