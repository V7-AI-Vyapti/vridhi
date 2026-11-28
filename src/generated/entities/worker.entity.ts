import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Worker extends CustomTypeormEntityBase {
    static tableName = 'worker';
    worker_id = CustomTypeormFields.AutoPK({ db_column: 'worker_id' });
    certification_status = CustomTypeormFields.Text({
        db_column: 'certification_status',
    });
    last_training = CustomTypeormFields.Text({ db_column: 'last_training' });
    highest_qualification = CustomTypeormFields.Text({
        db_column: 'highest_qualification',
    });
    employer_code = CustomTypeormFields.Text({ db_column: 'employer_code' });
    employer_name = CustomTypeormFields.Text({ db_column: 'employer_name' });
    employment_status = CustomTypeormFields.Text({
        db_column: 'employment_status',
    });
    qp_code = CustomTypeormFields.Text({ db_column: 'qp_code' });
    job_role = CustomTypeormFields.Text({ db_column: 'job_role' });
    skill = CustomTypeormFields.Text({ db_column: 'skill' });
    sector = CustomTypeormFields.Text({ db_column: 'sector' });
    pin_code = CustomTypeormFields.Text({ db_column: 'pin_code' });
    city = CustomTypeormFields.Text({ db_column: 'city' });
    district = CustomTypeormFields.Text({ db_column: 'district' });
    state = CustomTypeormFields.Text({ db_column: 'state' });
    languages = CustomTypeormFields.Text({ db_column: 'languages' });
    aadhaar_last4 = CustomTypeormFields.Text({ db_column: 'aadhaar_last4' });
    email = CustomTypeormFields.Text({ db_column: 'email' });
    phone = CustomTypeormFields.Text({ db_column: 'phone' });
    date_of_birth = CustomTypeormFields.Text({ db_column: 'date_of_birth' });
    gender = CustomTypeormFields.Text({ db_column: 'gender' });
    full_name = CustomTypeormFields.Text({ db_column: 'full_name' });
    sdms_id = CustomTypeormFields.Text({ db_column: 'sdms_id' });
    last_training_year = CustomTypeormFields.Integer({
        db_column: 'last_training_year',
    });
    monthly_income = CustomTypeormFields.Integer({
        db_column: 'monthly_income',
    });
    experience_years = CustomTypeormFields.Integer({
        db_column: 'experience_years',
    });
    nsqf_level = CustomTypeormFields.Integer({ db_column: 'nsqf_level' });
    age = CustomTypeormFields.Integer({ db_column: 'age' });
}
