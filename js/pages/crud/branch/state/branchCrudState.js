export class BranchCrudState {
    constructor(){
        this.branch = null;
        this.branch_list = null;
    }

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
}