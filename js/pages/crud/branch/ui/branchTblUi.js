import { TableUi } from "../crud/tblCrudUi.js";

export class BranchTableUi extends TableUi{
    constructor(table, onEdit) {
        super(table, onEdit);
    }
    
    processObject(object){
        delete object.company_id;
        return object; // Retorna o objeto já sem a propriedade
    }

    render(branch_list) {
        this.clear();
        branch_list.forEach(branch => {
            this.addRow(this.processObject(branch))         
        });
    }
}