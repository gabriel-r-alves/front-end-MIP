import { TableUi } from "../../../../shared/crud/tblCrudUi.js";

export class BranchTableUi extends TableUi{
    constructor(
        table,
        entity,
        onEdit,
    ) {
        super(
            table,
            onEdit,
            entity
        );
    }
    
    processObject(object){
        delete object.company_id;
        return object;
    }

    render(branch_list) {
        this.clear();
        branch_list.forEach(branch => {
            this.addRow(this.processObject(branch))         
        });
    }
}