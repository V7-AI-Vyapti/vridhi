import { Module } from '@nestjs/common';
import { FileIngestToolsModule } from '@available-tools/file-ingest-tools/file-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * File-ingest BullMQ processors (codegen):
 * - ImportAssessmentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-assessments-9.worker.ts
 * - ImportCareerGoalsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-career-goals-8.worker.ts
 * - ImportDependentsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-dependents-7.worker.ts
 * - ImportExperiencesWorker → available-tools/file-ingest-tools/file-ingest-worker/import-experiences-6.worker.ts
 * - ImportQualificationsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-qualifications-5.worker.ts
 * - ImportWorkersWorker → available-tools/file-ingest-tools/file-ingest-worker/import-workers-4.worker.ts
 * - ImportCounsellorsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-counsellors-3.worker.ts
 * - ImportNsqfQualificationsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-nsqf-qualifications-2.worker.ts
 * - ImportSkillsWorker → available-tools/file-ingest-tools/file-ingest-worker/import-skills-1.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, FileIngestToolsModule],
    providers: [],
    exports: [FileIngestToolsModule],
})
export class GeneratedFileIngestBackgroundWorkersModule {}
