import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { fileIngestApiControllers } from '@available-tools/file-ingest-tools/file-ingest-api';
import {
    ImportAssessmentsWorker,
    IMPORT_ASSESSMENTS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-assessments-9.worker';
import {
    ImportCareerGoalsWorker,
    IMPORT_CAREER_GOALS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-career-goals-8.worker';
import {
    ImportDependentsWorker,
    IMPORT_DEPENDENTS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-dependents-7.worker';
import {
    ImportExperiencesWorker,
    IMPORT_EXPERIENCES_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-experiences-6.worker';
import {
    ImportQualificationsWorker,
    IMPORT_QUALIFICATIONS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-qualifications-5.worker';
import {
    ImportWorkersWorker,
    IMPORT_WORKERS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-workers-4.worker';
import {
    ImportCounsellorsWorker,
    IMPORT_COUNSELLORS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-counsellors-3.worker';
import {
    ImportNsqfQualificationsWorker,
    IMPORT_NSQF_QUALIFICATIONS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-nsqf-qualifications-2.worker';
import {
    ImportSkillsWorker,
    IMPORT_SKILLS_QUEUE,
} from '@available-tools/file-ingest-tools/file-ingest-worker/import-skills-1.worker';

@Module({
    imports: [
        BullModule.forRoot({
            connection: {
                host: process.env.QUEUE_REDIS_HOST ?? '127.0.0.1',
                port: Number.parseInt(
                    process.env.QUEUE_REDIS_PORT ?? '6379',
                    10,
                ),
                username: process.env.QUEUE_REDIS_USERNAME || undefined,
                password: process.env.QUEUE_REDIS_PASSWORD || undefined,
                db: Number.parseInt(process.env.QUEUE_REDIS_DB ?? '0', 10),
                maxRetriesPerRequest: null,
            },
        }),
        BullModule.registerQueue({ name: IMPORT_ASSESSMENTS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_CAREER_GOALS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_DEPENDENTS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_EXPERIENCES_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_QUALIFICATIONS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_WORKERS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_COUNSELLORS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_NSQF_QUALIFICATIONS_QUEUE }),
        BullModule.registerQueue({ name: IMPORT_SKILLS_QUEUE }),
    ],
    controllers: [...fileIngestApiControllers],
    providers: [
        ImportAssessmentsWorker,
        ImportCareerGoalsWorker,
        ImportDependentsWorker,
        ImportExperiencesWorker,
        ImportQualificationsWorker,
        ImportWorkersWorker,
        ImportCounsellorsWorker,
        ImportNsqfQualificationsWorker,
        ImportSkillsWorker,
    ],
    exports: [],
})
export class FileIngestToolsModule {}
