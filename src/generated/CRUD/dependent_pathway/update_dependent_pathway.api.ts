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
import { DependentPathway } from '@entities/dependent_pathway.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const UpdateDependentPathwayRequestSchema = z
    .object({
        status: z.string(),
        title: z.string(),
        pathway_kind: z.string(),
        summary: z.string(),
        qp_code: z.string(),
        sector: z.string(),
        counsellor_id: z.number().int(),
        nsqf_level: z.number().int(),
        assessment_result_id: z.number().int().positive(),
        dependent_id: z.number().int().positive(),
        chosen: z.boolean(),
    })
    .partial();

export class UpdateDependentPathwayRequestDto extends createZodDto(
    UpdateDependentPathwayRequestSchema,
) {}

export const DependentPathwayIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class DependentPathwayIdParamsDto extends createZodDto(
    DependentPathwayIdParamsSchema,
) {}

@Injectable()
export class UpdateDependentPathwayService {
    async update(id: number, body: UpdateDependentPathwayRequestDto) {
        const record = await DependentPathway.getByPk(id);
        if (!record) {
            throw new NotFoundException('dependent_pathway not found');
        }
        const parsed = UpdateDependentPathwayRequestSchema.parse(body);
        await DependentPathway.updateByPk(id, parsed);
        return await DependentPathway.getByPk(id);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class UpdateDependentPathwayController {
    constructor(private readonly service: UpdateDependentPathwayService) {}

    @RequirePermission('dependent_pathway', 'update')
    @buildEndpoint({
        method: API_METHOD_TYPES.PATCH,
        path: '/dependent_pathway/:id',
        tags: ['dependent_pathway'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'dependent_pathway updated',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'dependent_pathway not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async updateDependentPathway(
        @Param() params: DependentPathwayIdParamsDto,
        @Body() body: UpdateDependentPathwayRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.update(params.id, body);
        return apiSuccess(data, {
            message: 'dependent_pathway updated',
        });
    }
}
