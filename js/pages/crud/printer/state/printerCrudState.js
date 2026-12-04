export class PrinterFormState {
    constructor() {
        this.printer = null
        this.printer_list = null
        this.branch_list = null;
        this.networksByBranchId = null;
        
    }


    setPrinter(printer){
        this.printer = printer;
    }


    setPrinterList(printer_list){
        this.printer_list = printer_list;
    }


    setBranchList(branches) {
        this.branches = branches;
    }


    setNetworkList(networks) {
        this.networksByBranchId = networks;
    }


    getPrinter(){
        return this.printer;
    }


    getPrinterList(){
        return this.printer_list;
    }

    
    getBranchList() {
        return this.branches;
    }
    

    getNetworks() {
        return this.networksByBranchId;
    }
}