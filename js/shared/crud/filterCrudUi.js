export class FilterCrudUi{
    constructor(
        filter,
        entity,
        getValuesByField,
        addNewFilter,
        removeFilter,
    ) {
        this.filter = filter;
        this.entity = entity;

        this.getValuesByField = getValuesByField;
        this.addNewFilter = addNewFilter;
        this.removeFilter = removeFilter;

        this.entityFields = [];
        this.updateEntityFields();

        this.createFilter();
        this.setupBaseEvents();
    }
    
    createFormFields(div) {
        // Escolher Campo
        const divField = document.createElement('div');

        const labelField = document.createElement('label');
        labelField.textContent = 'Campo: '
        labelField.htmlFor = 'filter-field'
        divField.appendChild(labelField);
        

        const selectField = document.createElement('select')
        selectField.id = 'filter-field'

        const optionDefault = document.createElement('option');
        optionDefault.textContent= 'Selecione...';
        optionDefault.value = '';

        selectField.appendChild(optionDefault);
        divField.appendChild(selectField);

        div.appendChild(divField);
        
        // ------------------------------------------
        
        // Escolher condição de procura
        const divCondition = document.createElement('div');

        const labelCondition = document.createElement('label');
        labelCondition.textContent = 'Condição: ';
        labelCondition.htmlFor = 'filter-condition';
        divCondition.appendChild(labelCondition);
        
        const selectCondition = document.createElement('select');
        selectCondition.id = 'filter-condition';

        const optionEqual = document.createElement('option');
        optionEqual.textContent= 'Igual';
        optionEqual.value = 'igual';

        const optionContains = document.createElement('option');
        optionContains.textContent= 'Contém';
        optionContains.value = 'contem';

        selectCondition.appendChild(optionDefault.cloneNode(true));
        selectCondition.appendChild(optionEqual);
        selectCondition.appendChild(optionContains);
        
        divCondition.appendChild(selectCondition);
        div.appendChild(divCondition);
        
        // ------------------------------------------
        
        // digitar/escolher o valor
        const divFieldValue = document.createElement('div');

        const labelValue = document.createElement('label');
        labelValue.htmlFor = 'value-filter';
        labelValue.textContent = 'Valor';
        divFieldValue.appendChild(labelValue);

        const divValue = document.createElement('div');
        divValue.id = 'value-container';
        divFieldValue.appendChild(divValue);

        const btnApply = document.createElement('button');
        btnApply.textContent = 'Aplicar filtro';
        btnApply.type = 'button';
        btnApply.id = 'btn-apply-filter'
        divFieldValue.appendChild(btnApply);
        div.appendChild(divFieldValue);
    }


    createActiveFiltersList(div) {
        const header = document.createElement('h3');
        header.textContent = 'Filtros Ativos:';
        div.appendChild(header);

        const activeFiltersList = document.createElement('ul');
        activeFiltersList.id = 'list-active-filters';
        div.appendChild(activeFiltersList);
    }


    createFilter() {
        const divFilterList = document.createElement('div');
        divFilterList.id = 'filters-list';
        this.createActiveFiltersList(divFilterList);

        this.filter.appendChild(divFilterList);      

        const divFilterFields = document.createElement('div');
        divFilterFields.id = 'filters-fields';
        this.filter.appendChild(divFilterFields);
        this.createFormFields(divFilterFields);

        this.populateSelectField();
    }

    
    get fieldSelect() {
        return document.getElementById('filter-field');
    }


    get conditionSelect() {
        return document.getElementById('filter-condition');
    }


    get saveFilterButton() {
        return document.getElementById('btn-apply-filter');
    }


    get valueContainer() {
        return document.getElementById('value-container');
    }


    get valueFilter() {
        return document.getElementById('value-filter');
    }


    get activeFiltersList() {
        return document.getElementById('list-active-filters')
    }


    getFieldByValue(list, value) {
        const key = list.find((obj) =>
            Object.values(obj).includes(value)
        );

        // Se achou o objeto, pega a primeira (e única) chave dele
        return key ? Object.keys(key)[0] : undefined;
    }


    setupBaseEvents() {
        this.saveFilterButton.addEventListener('click', () => {
                this.saveNewFilter();
        });

        this.fieldSelect.addEventListener(
            'change',
            () => {
                this.updateValueInput();
            }
        );

        this.conditionSelect.addEventListener(
            'change',
            () => {
                this.updateValueInput()
            }
        );
    }
    

    updateEntityFields() {
        this.entityFields = [];

        const attributesMap = this.entity.attributesMap;
        const attributesList = this.entity.attributesList;

        attributesList.forEach(attributeValue =>{
            let attribute = attributesMap[attributeValue];

            if (attribute.filterable){
                this.entityFields.push({                
                    [attribute.label]:attributeValue
                });
            }
        });
    }


    populateSelectField(){
        const fields = this.entityFields;
        const select = this.filter.querySelector('#filter-field');
        
        select.length = 1;

        fields.forEach(field => {
            const [[key, value]] = Object.entries(field);

            const option = document.createElement('option');

            option.textContent = key;
            option.value = value;

            
            select.appendChild(option);
        });
    }

    
    updateVisibility(element){
        const visibility = getComputedStyle(element).visibility;

        if (visibility === 'hidden') {
            element.style.visibility = 'visible';
        } else {
            element.style.visibility = 'hidden';
        }
    }


    createValueTextInput() {
        const input = document.createElement('input');

        input.type = 'text';
        input.id = 'value-filter';

        this.valueContainer.appendChild(input);
    }

    
    createValueSelect() {
        const select = document.createElement('select');
        select.id = 'value-filter';

        const newOption = document.createElement('option');
        newOption.value = '';
        newOption.textContent = 'Selecione...';
        select.add(newOption);
        this.valueContainer.appendChild(select);
    }


    populateValueSelect(valuesList) {
        if (!this.valueFilter) return;

        this.valueFilter.length = 1;

        valuesList.forEach(value => {
            const newOption = document.createElement('option');
            newOption.value = value;
            newOption.textContent = value;
            this.valueFilter.add(newOption);
        });
    }
    

    updateValueInput() {
        this.valueContainer.replaceChildren();

        const field = this.fieldSelect;
        const operator = this.conditionSelect.value;

        if (!field.value || !operator) {
            return;
        }
        
        if (operator === 'igual') {
            this.createValueSelect();

            const valuesList = this.getValuesByField(field.value);

            this.populateValueSelect(valuesList);
        }
        
        if (operator === 'contem') {
            this.createValueTextInput();
        }
    }


    getFilterValues() {
        const field = this.fieldSelect.value;
        const operator = this.conditionSelect.value;
        const value = this.valueFilter?.value ?? '';
        
        return {'field': field, 'operator': operator, 'value': value}
    }

    
    resetFilterFields() {
        this.fieldSelect.selectedIndex = 0;
        this.conditionSelect.selectedIndex = 0;

        document.getElementById('value-container').replaceChildren();
    }


    saveNewFilter() {
        const filter = this.getFilterValues();

        if (!filter.value || !filter.field || !filter.operator) {
            alert("Erro ao inserir novo filtro, valores incompletos!");
            return;
        }

        this.addNewFilter({
            field: filter.field,
            operator: filter.operator,
            value: filter.value
        });

        this.resetFilterFields();
    }

    
    createFilterActiveElemente(filter) {
        const item = document.createElement('li');

        const span = document.createElement('span');

        span.textContent = `${this.getFieldByValue(this.entityFields, filter.field)} ${filter.operator} ${filter.value} `;
        item.appendChild(span);

        const button = document.createElement('button');
        button.textContent = ' X ';
        
        button.addEventListener('click', () => {
            this.removeFilter({
                field: filter.field,
                operator: filter.operator,
                value: filter.value
            });
        });
        item.appendChild(button)
        return item;
    }


    renderFilterList(filters_list) {
        this.activeFiltersList.replaceChildren();

        for (const [field, fielters] of Object.entries(filters_list)) {
            if (fielters.length>=1){
                fielters.forEach(fielter =>{
                    let filterValue = {
                        field: field,
                        operator: fielter.operator,
                        value: fielter.value
                    }

                    this.activeFiltersList.appendChild(
                        this.createFilterActiveElemente(filterValue)
                    )
                })                
           }
        }
    }
}