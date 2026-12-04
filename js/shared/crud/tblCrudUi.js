export class TableUi{
    constructor(table, onEdit) {
        this.table = table;
        this.onEdit = onEdit;
    }


    render(objectList) {
        this.clear();

        if (objectList.length == 0){
            throw console.error('Lista vazia!')
        }

        // this.renderTblHeader(objectList[0])
        
        objectList.forEach(object => {
            this.addRow(object);
        });
    }

    // Ainda não implementado
    renderTblHeader(object){
        console.log(object)
        const thead = this.table.querySelector('thead');

        thead.innerHTML = '';

        const row = thead.insertRow();

        Object.keys(object).forEach(key => {
            const th = document.createElement('th');

            th.textContent = key;

            row.appendChild(th);
        });
    }


    clear() {
        const tbody = this.table.querySelector('tbody');
        tbody.replaceChildren();
    }

    
    addRow(object){
        const tbody = this.table.querySelector('tbody');
        const row = tbody.insertRow();

        const entries = Object.values(object);

        entries.forEach(object_value => {
            row.insertCell().textContent = object_value;
        });
        
        const actionCell = row.insertCell();

        const buttonEdit = document.createElement('button');
        buttonEdit.type = 'button';
        buttonEdit.textContent = 'Editar';
        buttonEdit.classList.add('btn-edit');

        buttonEdit.addEventListener('click', () => {
            this.onEdit?.(object);
        });

        actionCell.appendChild(buttonEdit);
    }
}