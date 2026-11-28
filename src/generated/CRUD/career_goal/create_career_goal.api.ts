import { Body, Controller, Injectable } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
} from '@vyapti/core/custom_api_response';
import { CareerGoal } from '@entities/career_goal.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const CreateCareerGoalRequestSchema = z.object({
    goal: z.string(),
    worker_id: z.number().int().positive(),
});

export class CreateCareerGoalRequestDto extends createZodDto(
    CreateCareerGoalRequestSchema,
) {}

@Injectable()
export class CreateCareerGoalService {
    async create(body: CreateCareerGoalRequestDto) {
        const parsed = CreateCareerGoalRequestSchema.parse(body);
        return await CareerGoal.createOne(parsed);
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class CreateCareerGoalController {
    constructor(private readonly service: CreateCareerGoalService) {}

    @RequirePermission('career_goal', 'create')
    @buildEndpoint({
        method: API_METHOD_TYPES.POST,
        path: '/career_goal',
        tags: ['career_goal'],
        responses: {
            [HTTP_STATUS_CODES.CREATED]: 'career_goal created',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async createCareerGoal(
        @Body() body: CreateCareerGoalRequestDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.create(body);
        return apiSuccess(data, {
            message: 'career_goal created',
        });
    }
}
