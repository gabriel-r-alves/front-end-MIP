import { FormBranchUi } from "../ui/branch/formBranchUi.js";

export class CrudBranchPage {
    constructor() {
        this.form = document.getElementById('form-crud-branch');

        this.formUi = new FormBranchUi(this.form);
    }
}