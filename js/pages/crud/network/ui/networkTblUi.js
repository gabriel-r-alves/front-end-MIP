import { TableUi } from "../../../../shared/crud/tblCrudUi.js"

export class NetworkTableUi extends TableUi{
    constructor(
        table,
        onEdit,        
        entity,
    ) {
        super(
            table,
            onEdit,
            entity
        );
    }
}