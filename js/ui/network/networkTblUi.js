export class NetworkTableUi{
    constructor(table, onEdit) {
        this.table = table;
        this.onEdit = onEdit;
    }


    render(networks, branches) {
        this.clear();

        networks.forEach(network => {
            const branch = branches.find(
                branch => String(branch.id) === String(network.branch_id)
            );
            
            this.addRow(
                network,
                branch?.name ?? 'Não identificada'
            );
        });
    }


    clear() {
        const tbody = this.table.querySelector('tbody');
        tbody.replaceChildren();
    }


    addRow(network, branchName) {
        const tbody = this.table.querySelector('tbody');
        const row = tbody.insertRow();

        row.insertCell().textContent = network.id
        row.insertCell().textContent = branchName
        row.insertCell().textContent = network.description
        row.insertCell().textContent = network.ip_version
        row.insertCell().textContent = network.start_readable
        row.insertCell().textContent = network.end_readable
        row.insertCell().textContent = network.collector_type
        
        const actionCell = row.insertCell();
        
        const buttonEdit = document.createElement('button');
        buttonEdit.type = 'button';
        buttonEdit.textContent = 'Editar';
        buttonEdit.classList.add('btn-edit');

        buttonEdit.addEventListener('click', () => {
            this.onEdit?.(network);
        });

        actionCell.appendChild(buttonEdit);
    }
}