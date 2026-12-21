export class TableUi{
    constructor(
        table,
        onEdit,
        entity
    ) {
        this.table = table;
        this.onEdit = onEdit;
        this.entity = entity;

        this.renderTblHeader();
    }


    render(objectList) {
        this.clear();

        if (objectList.length == 0){
            throw console.error('Lista vazia!')
        }
        
        objectList.forEach(object => {
            this.addRow(object);
        });
    }


    renderTblHeader(){
        const thead = this.table.querySelector('thead');
        const row = thead.insertRow();

        const attributesList = this.entity.attributesList;
        const attributesMap = this.entity.attributesMap

        attributesList.forEach(attribute => {
            let attributeValue = attributesMap[attribute]

            if (attributeValue.visible){
                const th = document.createElement('th');

                th.textContent = attributeValue.label;

                row.appendChild(th);
            }
        });
    }


    clear() {
        const tbody = this.table.querySelector('tbody');
        tbody.replaceChildren();
    }

    
    addRow(object){
        const tbody = this.table.querySelector('tbody');
        const row = tbody.insertRow();

        const attributesList = this.entity.attributesList

        attributesList.forEach(attribute => {
            row.insertCell().textContent = object[attribute];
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