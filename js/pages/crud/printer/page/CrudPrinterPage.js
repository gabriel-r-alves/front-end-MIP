import { FormPrinterUi } from "../ui/printer/formPrinterUi.js"
import { PrinterTableUi } from "../ui/printer/printerTblUI.js";

import { PrinterFormState } from "../models/state/printerCrudState.js";

import { getAllPrinters, insertPrinter, updatePrinter } from "../services/printerApi.js";
import { getAllBranches } from "../services/branchApi.js";
import { getAllNetworks } from "../services/networkApi.js";


export class CrudPrinterPage {
    constructor() {
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');
        
        this.crudState = new PrinterFormState();
        
        this.formUi = new FormPrinterUi(
            this.form,
            this.crudState,
            this.handlerSubmit,
            this.resetForm
        );
        this.tableUi = new PrinterTableUi(
            this.table,
            this.onEdit
        )
    }


    async init() {
        await this.loadData();

        this.formUi.fillForm();

        this.refreshTable();

        this.startAutoUpdate();        
    }


    refreshTable(){
        const printerData = this.crudState.getPrinterList();
        this.tableUi.render(printerData);
    }


    startAutoUpdate() {
        const update = async () => {
            await this.loadData();

            setTimeout(
                update,
                5 * 60 * 1000
            );
        };

        setTimeout(
            update,
            5 * 60 * 1000
        );
    }


    async loadData() {
        const branchesData = await getAllBranches();
        
        if (branchesData.length == 0) {
            throw console.error('Lista de Branches vazia!');
        }
        
        this.crudState.setBranchList(branchesData);

        const networksByBranchId = await getAllNetworks();
        if (networksByBranchId.length == 0) {
            throw console.error('Erro ao obter NetworksByBranchId vazia!');
        }
        
        this.crudState.setNetworkList(networksByBranchId);
        
        const printersData = await getAllPrinters();
        if (printersData.length == 0) {
            throw console.error('Erro ao obter Printers vazia!');
        }

        this.crudState.setPrinterList(printersData);
    }


    handlerSubmit = async (printerData) => {
        const printer = this.crudState.getPrinter();
            
        if (printer) {
            await updatePrinter(
                printer.num_serial,
                printerData
            );
        } else {
            await insertPrinter(printerData);
        }

        this.crudState.printer = null;

        await this.loadData();
    }
    
    
    resetForm = () => {
        this.crudState.printer = null;
        this.formUi.clear();
    }


    onEdit = async (printer) => {
        this.crudState.setPrinter(printer);
        this.formUi.fillForm(printer);
    }
}