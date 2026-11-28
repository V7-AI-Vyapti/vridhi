import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { entityIngestApiControllers } from '@available-tools/entity-ingest-tools/entity-ingest-api';
import {
    BuildDependentOpportunityWorker,
    BUILD_DEPENDENT_OPPORTUNITY_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-opportunity-18.worker';
import {
    BuildOpportunityWorker,
    BUILD_OPPORTUNITY_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-opportunity-17.worker';
import {
    BuildDependentPathwayStepsWorker,
    BUILD_DEPENDENT_PATHWAY_STEPS_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathway-steps-16.worker';
import {
    BuildDependentPathwaysWorker,
    BUILD_DEPENDENT_PATHWAYS_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-dependent-pathways-15.worker';
import {
    ScoreAssessmentWorker,
    SCORE_ASSESSMENT_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/score-assessment-14.worker';
import {
    BuildPathwayStepsWorker,
    BUILD_PATHWAY_STEPS_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-steps-13.worker';
import {
    BuildPathwayWorker,
    BUILD_PATHWAY_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-pathway-12.worker';
import {
    BuildSkillGapWorker,
    BUILD_SKILL_GAP_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-gap-11.worker';
import {
    BuildSkillPassportWorker,
    BUILD_SKILL_PASSPORT_QUEUE,
} from '@available-tools/entity-ingest-tools/entity-ingest-worker/build-skill-passport-10.worker';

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
        BullModule.registerQueue({ name: BUILD_DEPENDENT_OPPORTUNITY_QUEUE }),
        BullModule.registerQueue({ name: BUILD_OPPORTUNITY_QUEUE }),
        BullModule.registerQueue({ name: BUILD_DEPENDENT_PATHWAY_STEPS_QUEUE }),
        BullModule.registerQueue({ name: BUILD_DEPENDENT_PATHWAYS_QUEUE }),
        BullModule.registerQueue({ name: SCORE_ASSESSMENT_QUEUE }),
        BullModule.registerQueue({ name: BUILD_PATHWAY_STEPS_QUEUE }),
        BullModule.registerQueue({ name: BUILD_PATHWAY_QUEUE }),
        BullModule.registerQueue({ name: BUILD_SKILL_GAP_QUEUE }),
        BullModule.registerQueue({ name: BUILD_SKILL_PASSPORT_QUEUE }),
    ],
    controllers: [...entityIngestApiControllers],
    providers: [
        BuildDependentOpportunityWorker,
        BuildOpportunityWorker,
        BuildDependentPathwayStepsWorker,
        BuildDependentPathwaysWorker,
        ScoreAssessmentWorker,
        BuildPathwayStepsWorker,
        BuildPathwayWorker,
        BuildSkillGapWorker,
        BuildSkillPassportWorker,
    ],
    exports: [],
})
export class EntityIngestToolsModule {}
