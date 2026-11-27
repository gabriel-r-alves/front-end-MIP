import { postBranch } from "../../services/branchApi.js";

export class FormBranchUi {
    constructor(form) {
        this.form = form;
        
        this.setupEvents();
    }
    
    setupEvents() {
        this.form.addEventListener(
            'submit', async(event)=>{
                event.preventDefault();
        
                const formData = new FormData(this.form);
        
                const data = Object.fromEntries(formData.entries());
                data.company_id = '1' // temporariamente, irá obter do login
                // console.log(data);
                postBranch(data);

                this.form.reset();
            }
        );
    }
}