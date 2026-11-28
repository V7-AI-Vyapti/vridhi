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
import { NsqfQualification } from '@entities/nsqf_qualification.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const NsqfQualificationIdParamsSchema = z.object({
    id: z.coerce.number().int().positive(),
});

export class NsqfQualificationIdParamsDto extends createZodDto(
    NsqfQualificationIdParamsSchema,
) {}

@Injectable()
export class ViewNsqfQualificationService {
    async getById(id: number) {
        const record = await NsqfQualification.getByPk(id);
        if (!record) {
            throw new NotFoundException('nsqf_qualification not found');
        }
        return record;
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ViewNsqfQualificationController {
    constructor(private readonly service: ViewNsqfQualificationService) {}

    @RequirePermission('nsqf_qualification', 'view')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/nsqf_qualification/:id',
        tags: ['nsqf_qualification'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'nsqf_qualification fetched',
            [HTTP_STATUS_CODES.NOT_FOUND]: 'nsqf_qualification not found',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async getNsqfQualification(
        @Param() params: NsqfQualificationIdParamsDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const data = await this.service.getById(params.id);
        return apiSuccess(data, {
            message: 'nsqf_qualification fetched',
        });
    }
}
