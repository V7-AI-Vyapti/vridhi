import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Assessment extends CustomTypeormEntityBase {
    static tableName = 'assessment';
    assessment_id = CustomTypeormFields.AutoPK({ db_column: 'assessment_id' });
    answers = CustomTypeormFields.Text({ db_column: 'answers' });
    dependent_id = CustomTypeormFields.FK({
        model_name: 'dependent',
        db_column: 'dependent_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
