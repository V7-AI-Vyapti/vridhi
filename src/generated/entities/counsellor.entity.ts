import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Counsellor extends CustomTypeormEntityBase {
    static tableName = 'counsellor';
    counsellor_id = CustomTypeormFields.AutoPK({ db_column: 'counsellor_id' });
    registration_no = CustomTypeormFields.Text({
        db_column: 'registration_no',
    });
    cadre = CustomTypeormFields.Text({ db_column: 'cadre' });
    sector = CustomTypeormFields.Text({ db_column: 'sector' });
    district = CustomTypeormFields.Text({ db_column: 'district' });
    phone = CustomTypeormFields.Text({ db_column: 'phone' });
    full_name = CustomTypeormFields.Text({ db_column: 'full_name' });
}
