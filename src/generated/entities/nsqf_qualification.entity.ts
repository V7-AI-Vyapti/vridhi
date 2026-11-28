import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class NsqfQualification extends CustomTypeormEntityBase {
    static tableName = 'nsqf_qualification';
    nsqf_qualification_id = CustomTypeormFields.AutoPK({
        db_column: 'nsqf_qualification_id',
    });
    description = CustomTypeormFields.Text({ db_column: 'description' });
    pathway_use = CustomTypeormFields.Text({ db_column: 'pathway_use' });
    related_skill = CustomTypeormFields.Text({ db_column: 'related_skill' });
    qp_code = CustomTypeormFields.Text({ db_column: 'qp_code' });
    job_role = CustomTypeormFields.Text({ db_column: 'job_role' });
    sector = CustomTypeormFields.Text({ db_column: 'sector' });
    nsqf_level = CustomTypeormFields.Integer({ db_column: 'nsqf_level' });
}
