import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class AssessmentResult extends CustomTypeormEntityBase {
    static tableName = 'assessment_result';
    assessment_result_id = CustomTypeormFields.AutoPK({
        db_column: 'assessment_result_id',
    });
    recommended_pathway = CustomTypeormFields.Text({
        db_column: 'recommended_pathway',
    });
    enterprise = CustomTypeormFields.Integer({ db_column: 'enterprise' });
    analytical = CustomTypeormFields.Integer({ db_column: 'analytical' });
    creative = CustomTypeormFields.Integer({ db_column: 'creative' });
    assessment_id = CustomTypeormFields.FK({
        model_name: 'assessment',
        db_column: 'assessment_id',
    });
    dependent_id = CustomTypeormFields.FK({
        model_name: 'dependent',
        db_column: 'dependent_id',
    });
}
