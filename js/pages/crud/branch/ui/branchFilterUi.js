import { FilterCrudUi } from "../../../../shared/crud/filterCrudUi.js";


export class BranchFilterUi extends FilterCrudUi{
    constructor(
        filter,
        entity,
        getValuesByField,
        addNewFilter,
        removeFilter,
    ) {
        super(
            filter,
            entity,
            getValuesByField,
            addNewFilter,
            removeFilter,
        )
    }
}