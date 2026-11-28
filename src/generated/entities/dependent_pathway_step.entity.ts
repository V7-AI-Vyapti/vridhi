import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class DependentPathwayStep extends CustomTypeormEntityBase {
    static tableName = 'dependent_pathway_step';
    dependent_pathway_step_id = CustomTypeormFields.AutoPK({
        db_column: 'dependent_pathway_step_id',
    });
    detail = CustomTypeormFields.Text({ db_column: 'detail' });
    title = CustomTypeormFields.Text({ db_column: 'title' });
    step_order = CustomTypeormFields.Integer({ db_column: 'step_order' });
    dependent_pathway_id = CustomTypeormFields.FK({
        model_name: 'dependent_pathway',
        db_column: 'dependent_pathway_id',
    });
}
