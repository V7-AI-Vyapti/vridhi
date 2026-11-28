import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class SkillPassport extends CustomTypeormEntityBase {
    static tableName = 'skill_passport';
    skill_passport_id = CustomTypeormFields.AutoPK({
        db_column: 'skill_passport_id',
    });
    qualification_summary = CustomTypeormFields.Text({
        db_column: 'qualification_summary',
    });
    skill_summary = CustomTypeormFields.Text({ db_column: 'skill_summary' });
    trade = CustomTypeormFields.Text({ db_column: 'trade' });
    experience_years = CustomTypeormFields.Integer({
        db_column: 'experience_years',
    });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
}
