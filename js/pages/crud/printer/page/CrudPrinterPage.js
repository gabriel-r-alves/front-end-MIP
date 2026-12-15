import { FormPrinterUi } from "../ui/formPrinterUi.js"
import { PrinterTableUi } from "../ui/printerTblUI.js";

import { PrinterFormState } from "../state/printerCrudState.js";

import { EntityPrinter } from "../entity/entityPrinter.js";

import { getAllPrinters, insertPrinter, updatePrinter } from "../../../../api/printerApi.js";
import { getAllBranches } from "../../../../api/branchApi.js";
import { getAllNetworks } from "../../../../api/networkApi.js";


export class CrudPrinterPage {
    constructor() {
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');
        
        this.crudState = new PrinterFormState();

        this.entity = new EntityPrinter();
        
        this.formUi = new FormPrinterUi(
            this.form,
            this.crudState,
            this.handlerSubmit,
            this.resetForm,
            this.entity,
        );
        this.tableUi = new PrinterTableUi(
            this.table,
            this.onEdit,
            this.entity,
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