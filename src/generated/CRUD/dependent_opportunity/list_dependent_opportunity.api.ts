import { Controller, Injectable, Query } from '@nestjs/common';
import { buildEndpoint } from '@vyapti/core/custom_api';
import {
    apiSuccess,
    type ApiSuccessResponse,
    buildPaginationMeta,
} from '@vyapti/core/custom_api_response';
import { DependentOpportunity } from '@entities/dependent_opportunity.entity';
import { API_METHOD_TYPES, HTTP_STATUS_CODES } from '@vulcan/shared/constants';
import { VULCAN_API_CONFIG } from '@vulcan/vulcan.config';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { ILike } from 'typeorm';
import {
    buildAllowedOrder,
    normalizeSearch,
    resolvePagination,
} from '@vulcan/shared/utils/list-query';
import { AUTH_BEARER_DECORATORS, AUTH_MESSAGES } from '@vyapti/auth';
import { RequirePermission } from '@vyapti/rbac';

export const ListDependentOpportunityQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().optional().nullable(),
    sortBy: z
        .enum(['dependent_opportunity_id', 'sdms_url'])
        .default('dependent_opportunity_id'),
    sortOrder: z.preprocess(
        (value) => (typeof value === 'string' ? value.toUpperCase() : value),
        z.enum(['ASC', 'DESC']).default('DESC'),
    ),
    dependent_pathway_id: z.coerce.number().int().positive().optional(),
});

export class ListDependentOpportunityQueryDto extends createZodDto(
    ListDependentOpportunityQuerySchema,
) {}

const LIST_DEPENDENT_OPPORTUNITY_SORT_COLUMNS = {
    dependent_opportunity_id: 'dependent_opportunity_id',
    sdms_url: 'sdms_url',
} as const;

@Injectable()
export class ListDependentOpportunityService {
    async list(query: ListDependentOpportunityQueryDto) {
        const pagination = resolvePagination(query);
        const search = normalizeSearch(query.search);
        const where: Record<string, unknown> = {};
        if (search) {
            where.sdms_url = ILike(`%${search}%`);
        }
        if (query.dependent_pathway_id != null) {
            where.dependent_pathway_id = query.dependent_pathway_id;
        }
        const order = buildAllowedOrder({
            columns: LIST_DEPENDENT_OPPORTUNITY_SORT_COLUMNS,
            sortBy: query.sortBy,
            sortOrder: query.sortOrder,
            defaultSortBy: 'dependent_opportunity_id',
            defaultSortOrder: 'DESC',
        });
        const [rows, total] = await Promise.all([
            DependentOpportunity.filter(where, {
                order,
                skip: pagination.skip,
                take: pagination.take,
            }),
            DependentOpportunity.countOf(where),
        ]);
        return { items: rows, total, pagination };
    }
}

@Controller({
    path: VULCAN_API_CONFIG.path,
    version: VULCAN_API_CONFIG.version,
})
export class ListDependentOpportunityController {
    constructor(private readonly service: ListDependentOpportunityService) {}

    @RequirePermission('dependent_opportunity', 'list')
    @buildEndpoint({
        method: API_METHOD_TYPES.GET,
        path: '/dependent_opportunity',
        tags: ['dependent_opportunity'],
        responses: {
            [HTTP_STATUS_CODES.OK]: 'dependent_opportunity list fetched',
            [HTTP_STATUS_CODES.UNAUTHORIZED]: AUTH_MESSAGES.UNAUTHORIZED,
        },
        decorators: AUTH_BEARER_DECORATORS,
    })
    async listDependentOpportunity(
        @Query() query: ListDependentOpportunityQueryDto,
    ): Promise<ApiSuccessResponse<unknown>> {
        const { items, total, pagination } = await this.service.list(query);
        return apiSuccess(items, {
            message: 'dependent_opportunity list fetched',
            meta: buildPaginationMeta(pagination.page, pagination.limit, total),
        });
    }
}
