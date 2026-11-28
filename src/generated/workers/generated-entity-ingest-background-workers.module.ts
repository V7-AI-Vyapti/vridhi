import { Module } from '@nestjs/common';
import { EntityIngestToolsModule } from '@available-tools/entity-ingest-tools/entity-ingest-tools.module';
import { WorkerQueueInfrastructureModule } from '../../workers/worker-queue-infrastructure.module';

/**
 * Entity-ingest BullMQ processors (codegen):
 * - BuildDependentOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-opportunity-18.worker.ts
 * - BuildOpportunityWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-opportunity-17.worker.ts
 * - BuildDependentPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathway-steps-16.worker.ts
 * - BuildDependentPathwaysWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathways-15.worker.ts
 * - ScoreAssessmentWorker → available-tools/entity-ingest-tools/entity-ingest-worker/score-assessment-14.worker.ts
 * - BuildPathwayStepsWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-steps-13.worker.ts
 * - BuildPathwayWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-12.worker.ts
 * - BuildSkillGapWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-gap-11.worker.ts
 * - BuildSkillPassportWorker → available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-passport-10.worker.ts
 */

@Module({
    imports: [WorkerQueueInfrastructureModule, EntityIngestToolsModule],
    providers: [],
    exports: [EntityIngestToolsModule],
})
export class GeneratedEntityIngestBackgroundWorkersModule {}
