import {
    Body,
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
import { WorkerPathway } from '@entities/worker_pathway.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateWorkerPathwayRequestSchema = z
    .object({
        status: z.string(),
        title: z.string(),
        pathway_kind: z.string(),
        summary: z.string(),
        qp_code: z.string(),
        sector: z.string(),
        counsellor_id: z.number().int(),
        nsqf_level: z.number().int(),
        skill_gap_id: z.number().int().positive(),
        worker_id: z.number().int().positive(),
    })
    .partial();

export class UpdateWorkerPathwayRequestDto extends createZodDto(
    UpdateWorkerPathwayRequestSchema,
) {}

export const WorkerPathwayIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class WorkerPathwayIdParamsDto extends createZodDto(
    WorkerPathwayIdParamsSchema,
) {}

@Injectable()
export class UpdateWorkerPathwayService {
    async update(id: number, body: UpdateWorkerPathwayRequestDto) {
        const record = await WorkerPathway.getByPk(id);
        if (!record) {
            throw new NotFoundException('worker_pathway not found');
        }
        const parsed = UpdateWorkerPathwayRequestSchema.parse(body);
        await WorkerPathway.updateByPk(id, parsed);
        return await WorkerPathway.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateWorkerPathwayController {
    constructor(private readonly service: UpdateWorkerPathwayService) {}

    @RequirePermission('worker_pathway', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/worker_pathway/:id',
        tags: ['worker_pathway'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'worker_pathway updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'worker_pathway not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateWorkerPathway(
        @Param() params: WorkerPathwayIdParamsDto,
        @Body() body: UpdateWorkerPathwayRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'worker_pathway updated',
        });
    }
}
