import { FilterCrudUi } from "../../../../shared/crud/filterCrudUi.js";

export class PrinterFilterUi extends FilterCrudUi{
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