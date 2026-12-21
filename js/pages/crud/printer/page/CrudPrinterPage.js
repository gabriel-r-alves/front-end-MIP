import { FormPrinterUi } from "../ui/formPrinterUi.js";
import { PrinterTableUi } from "../ui/printerTblUi.js";
import { PrinterFilterUi } from "../ui/printerFilterUi.js";

import { PrinterCrudState } from "../state/printerCrudState.js";

import { EntityPrinter } from "../entity/entityPrinter.js";

import { getAllPrinters, insertPrinter, updatePrinter } from "../../../../api/printerApi.js";
import { getAllBranches } from "../../../../api/branchApi.js";
import { getAllNetworks } from "../../../../api/networkApi.js";


export class CrudPrinterPage {
    constructor() {
        this.filter = document.getElementById('div-filter-crud');
        this.form = document.getElementById('form-crud');
        this.table = document.getElementById('tbl-crud');

        this.entity = new EntityPrinter();

        this.crudState = new PrinterCrudState(this.entity);
        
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
        );
        this.filterUi = new PrinterFilterUi(
            this.filter,
            this.entity,
            this.getValuesByField,
            this.addNewFilter,
            this.removeFilter,
        )
    }


    async init() {
        await this.loadData();

        this.formUi.fillForm();

        this.refreshTable();

        this.startAutoUpdate();        
    }


    refreshTable() {
        const printerData = this.crudState.getPrinterSortedList();
        this.tableUi.render(printerData);
        
        const filtersAcitve = this.crudState.getFilterList();
        this.filterUi.renderFilterList(filtersAcitve);
    }


    startAutoUpdate() {
        const update = async () => {
            await this.loadData();
            this.refreshTable();

            setTimeout(update, 5 * 60 * 1000);
        };

        setTimeout(update, 5 * 60 * 1000);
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
            await updatePrinter(printer.num_serial, printerData);
        } else {
            await insertPrinter(printerData);
        }

        this.crudState.setPrinter(null);

        await this.loadData();
        this.refreshTable();
    }
    
    
    resetForm = () => {
        this.crudState.printer = null;
        this.formUi.clear();
    }


    onEdit = (printer) => {
        this.crudState.setPrinter(printer);
        this.formUi.fillForm(printer);
    }


    getValuesByField = (field) => {
        const printers = this.crudState.getPrinterSortedList() ?? [];

        const values = printers
            .map(printer => printer[field])
            .filter(value =>
                value !== null &&
                value !== undefined &&
                value !== ''
            );

        return [...new Set(values)];
    }


    addNewFilter = (filter) => {
        this.crudState.setNewFilter(filter);
        this.refreshTable();
    }


    removeFilter = (filter) => {
        this.crudState.removeFilter(filter);
        this.refreshTable();
    }
}