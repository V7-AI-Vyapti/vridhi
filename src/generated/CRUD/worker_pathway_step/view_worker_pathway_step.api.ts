import {
    Controller,
    Injectable,
    NotFoundException,
    Param,
} from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { WorkerPathwayStep } from '@entities/worker_pathway_step.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const WorkerPathwayStepIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class WorkerPathwayStepIdParamsDto extends createZodDto(
    WorkerPathwayStepIdParamsSchema,
) {}

@Injectable()
export class ViewWorkerPathwayStepService {
    async getById(id: number) {
        const record = await WorkerPathwayStep.getByPk(id);
        if (!record) {
            throw new NotFoundException('worker_pathway_step not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewWorkerPathwayStepController {
    constructor(private readonly service: ViewWorkerPathwayStepService) {}

    @RequirePermission('worker_pathway_step', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/worker_pathway_step/:id',
        tags: ['worker_pathway_step'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'worker_pathway_step fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'worker_pathway_step not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getWorkerPathwayStep(
        @Param() params: WorkerPathwayStepIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'worker_pathway_step fetched',
        });
    }
}
