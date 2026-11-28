import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Qualification extends CustomTypeormEntityBase {
    static tableName = 'qualification';
    qualification_id = CustomTypeormFields.AutoPK({
        db_column: 'qualification_id',
    });
    board = CustomTypeormFields.Text({ db_column: 'board' });
    qualification_name = CustomTypeormFields.Text({
        db_column: 'qualification_name',
    });
    year = CustomTypeormFields.Integer({ db_column: 'year' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
}
