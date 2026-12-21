import { FormUi } from "../../../../shared/crud/formCrudUi.js";

export class BranchFormUi extends FormUi{
    constructor(
        form,
        entity,
        handlerSubmit,
        resetForm
    ) {
        super(
            form,
            entity,
            handlerSubmit,
            resetForm
        );
    }
}

