import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class WorkerPathway extends CustomTypeormEntityBase {
    static tableName = 'worker_pathway';
    worker_pathway_id = CustomTypeormFields.AutoPK({
        db_column: 'worker_pathway_id',
    });
    status = CustomTypeormFields.Text({ db_column: 'status' });
    title = CustomTypeormFields.Text({ db_column: 'title' });
    pathway_kind = CustomTypeormFields.Text({ db_column: 'pathway_kind' });
    summary = CustomTypeormFields.Text({ db_column: 'summary' });
    qp_code = CustomTypeormFields.Text({ db_column: 'qp_code' });
    sector = CustomTypeormFields.Text({ db_column: 'sector' });
    counsellor_id = CustomTypeormFields.Integer({ db_column: 'counsellor_id' });
    nsqf_level = CustomTypeormFields.Integer({ db_column: 'nsqf_level' });
    skill_gap_id = CustomTypeormFields.FK({
        model_name: 'skill_gap',
        db_column: 'skill_gap_id',
    });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
}
