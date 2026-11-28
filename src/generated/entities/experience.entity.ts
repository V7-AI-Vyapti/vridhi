import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Experience extends CustomTypeormEntityBase {
    static tableName = 'experience';
    experience_id = CustomTypeormFields.AutoPK({ db_column: 'experience_id' });
    role_title = CustomTypeormFields.Text({ db_column: 'role_title' });
    employer_name = CustomTypeormFields.Text({ db_column: 'employer_name' });
    district = CustomTypeormFields.Text({ db_column: 'district' });
    wage_per_day = CustomTypeormFields.Integer({ db_column: 'wage_per_day' });
    years = CustomTypeormFields.Integer({ db_column: 'years' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
}
