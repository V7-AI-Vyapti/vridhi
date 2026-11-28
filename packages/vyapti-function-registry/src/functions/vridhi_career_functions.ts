import type { FunctionDefinition } from '../types.js';

type Row = Record<string, unknown>;

const RECORDS_RETURN = [
    {
        attribute_name: 'records',
        attribute_data_type: 'object[]',
        order: 1,
    },
];

const GOAL_LEVELS = {
    career_growth: 'moderate',
    better_job: 'zero',
    career_change: 'significant',
} as const;

const GAP_PATHWAYS = {
    moderate: {
        pathway_kind: 'upskilling',
        title: 'Upskilling',
        summary: 'Short courses close a moderate gap against the next role.',
    },
    zero: {
        pathway_kind: 'direct_employment',
        title: 'Direct employment',
        summary: 'Current skills meet the role. Pathway is direct employment.',
    },
    significant: {
        pathway_kind: 'transition',
        title: 'Career transition',
        summary:
            'Current trade does not meet the new role. Pathway is a transition.',
    },
} as const;

const PATHWAY_STEPS: Record<
    string,
    Array<{ title: string; detail: string }>
> = {
    upskilling: [
        {
            title: 'Short targeted course',
            detail: 'Close the listed missing skills',
        },
        {
            title: 'Practice on the current trade',
            detail: 'Apply the course on the job',
        },
        {
            title: 'Counsellor review',
            detail: 'Move status from initial toward final',
        },
    ],
    direct_employment: [
        {
            title: 'Match the current trade',
            detail: 'Opening fits the skill passport',
        },
        { title: 'Direct employment', detail: 'Apply without a bridge course' },
        {
            title: 'SDMS handoff',
            detail: 'Redirect through the opportunity url',
        },
    ],
    transition: [
        {
            title: 'New-trade foundation',
            detail: 'Start the skills the current trade lacks',
        },
        {
            title: 'Bridge course',
            detail: 'Move from the old trade into the target role',
        },
        {
            title: 'Transition placement',
            detail: 'Counsellor validates the new pathway',
        },
    ],
    higher_education: [
        {
            title: 'Stream and institute guidance',
            detail: 'Degree or diploma options',
        },
        {
            title: 'Entrance and scholarship support',
            detail: 'Application checklist',
        },
        { title: 'Education roadmap', detail: 'Counsellor-validated plan' },
    ],
    employment: [
        {
            title: 'Career cluster shortlisting',
            detail: 'Vocational and professional roles',
        },
        {
            title: 'Skill bridge courses',
            detail: 'Portfolio and interview prep',
        },
        { title: 'Job match', detail: 'Employer or apprenticeship opening' },
    ],
    self_employment: [
        {
            title: 'Enterprise orientation',
            detail: 'Ideation and market basics',
        },
        { title: 'Micro-business incubation', detail: 'Mentored sprint' },
        { title: 'Seed listing', detail: 'SDMS self-employment scheme' },
    ],
};

const DEPENDENT_PATHWAYS = [
    {
        pathway_kind: 'higher_education',
        title: 'Higher education',
        summary: 'Analytical depth suggests a degree or diploma path.',
    },
    {
        pathway_kind: 'employment',
        title: 'Employment',
        summary: 'Applied problem-solving aligns with a job pathway.',
    },
    {
        pathway_kind: 'self_employment',
        title: 'Self-employment',
        summary: 'Initiative aligns with an enterprise pathway.',
    },
] as const;

const DEFAULT_ROLE_REQUIREMENTS = {
    career_growth: {
        level: GOAL_LEVELS.career_growth,
        target_role: 'Senior skilled trade',
        missing_skills: ['supervision', 'blueprint reading'],
    },
    better_job: {
        level: GOAL_LEVELS.better_job,
        target_role: 'Employment in the current trade',
        missing_skills: [],
    },
    career_change: {
        level: GOAL_LEVELS.career_change,
        target_role: 'A new trade',
        missing_skills: ['new-trade foundation', 'bridge training'],
    },
};

type RoleRequirement = {
    level: string;
    target_role: string;
    missing_skills: string[];
};

function definition(args: {
    name: string;
    description: string;
    attributes: FunctionDefinition['function_attributes'];
}): FunctionDefinition {
    return {
        function_name: args.name,
        function_description: args.description,
        function_attributes: args.attributes,
        function_returns: RECORDS_RETURN,
        is_async: false,
    };
}

function isRow(value: unknown): value is Row {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asRows(value: unknown): Row[] {
    if (!Array.isArray(value)) {
        return [];
    }

    const rows: Row[] = [];

    for (const item of value) {
        if (isRow(item)) {
            rows.push(item);
        }
    }

    return rows;
}

function readText(row: Row, key: string): string {
    const value = row[key];

    if (typeof value === 'string') {
        return value.trim();
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }

    return '';
}

function readId(row: Row, key: string): number {
    const value = row[key];
    const parsed = typeof value === 'number' ? value : Number(value);

    if (!Number.isFinite(parsed)) {
        return 0;
    }

    return Math.trunc(parsed);
}

function parseObject(value: unknown): Row {
    if (isRow(value)) {
        return value;
    }

    if (typeof value !== 'string' || value.trim().length === 0) {
        return {};
    }

    const parsed: unknown = JSON.parse(value);

    if (!isRow(parsed)) {
        throw new Error('Expected a JSON object');
    }

    return parsed;
}

function rowsByWorker(rows: Row[]): Map<number, Row[]> {
    const grouped = new Map<number, Row[]>();

    for (const row of rows) {
        const workerId = readId(row, 'worker_id');
        const existing = grouped.get(workerId);

        if (existing) {
            existing.push(row);
        } else {
            grouped.set(workerId, [row]);
        }
    }

    return grouped;
}

function joinNames(rows: Row[], key: string): string {
    const names: string[] = [];

    for (const row of rows) {
        const name = readText(row, key);

        if (name.length > 0 && !names.includes(name)) {
            names.push(name);
        }
    }

    return names.join(', ');
}

function sumYears(rows: Row[]): number {
    let total = 0;

    for (const row of rows) {
        const years = Number(row.years);

        if (Number.isFinite(years)) {
            total += years;
        }
    }

    return total;
}

function readRoleRequirements(value: unknown): Record<string, RoleRequirement> {
    const parsed = parseObject(value);
    const requirements: Record<string, RoleRequirement> = {};

    for (const [goal, fallback] of Object.entries(DEFAULT_ROLE_REQUIREMENTS)) {
        const configured = parsed[goal];
        const source = isRow(configured) ? configured : fallback;
        const missing = source.missing_skills;
        const missingSkills: string[] = [];

        if (Array.isArray(missing)) {
            for (const skill of missing) {
                if (typeof skill === 'string' && skill.trim().length > 0) {
                    missingSkills.push(skill.trim());
                }
            }
        } else {
            for (const skill of fallback.missing_skills) {
                missingSkills.push(skill);
            }
        }

        requirements[goal] = {
            level: readText(source, 'level') || fallback.level,
            target_role:
                readText(source, 'target_role') || fallback.target_role,
            missing_skills: missingSkills,
        };
    }

    return requirements;
}

function readPrompts(value: unknown): number[] {
    let parsed = value;

    if (typeof value === 'string' && value.includes('|')) {
        parsed = value.split('|');
    } else if (typeof value === 'string') {
        parsed = JSON.parse(value);
    }

    if (isRow(parsed) && 'prompts' in parsed) {
        parsed = parsed.prompts;
    }

    if (!Array.isArray(parsed) || parsed.length < 3) {
        throw new Error(
            'assessment.answers must be 2|2|2 or {"prompts":[q1,q2,q3]}',
        );
    }

    return [Number(parsed[0]), Number(parsed[1]), Number(parsed[2])];
}

const LEVEL_PATHWAY_USE = {
    moderate: 'upskilling',
    zero: 'direct_employment',
    significant: 'transition',
} as const;

function pickQualification(args: {
    rows: Row[];
    pathwayUse: string;
    skill?: string;
}): Row | undefined {
    for (const row of args.rows) {
        if (readText(row, 'pathway_use') !== args.pathwayUse) {
            continue;
        }

        if (args.skill && readText(row, 'related_skill') !== args.skill) {
            continue;
        }

        return row;
    }

    return undefined;
}

function pickCounsellorId(rows: Row[], sector: string): number {
    for (const row of rows) {
        if (
            readText(row, 'sector') === sector &&
            readText(row, 'cadre') === 'subject_expert'
        ) {
            return readId(row, 'counsellor_id');
        }
    }

    for (const row of rows) {
        if (readText(row, 'cadre') === 'general') {
            return readId(row, 'counsellor_id');
        }
    }

    return 0;
}

function parentKey(value: unknown): string {
    if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
    }

    return 'worker_pathway_id';
}

function opportunityKind(pathwayKind: string): string {
    if (
        pathwayKind === 'direct_employment' ||
        pathwayKind === 'employment' ||
        pathwayKind === 'self_employment'
    ) {
        return 'job';
    }

    return 'training';
}

export const buildSkillPassportDefinition = definition({
    name: 'build_skill_passport',
    description:
        'Build one skill passport row per worker from worker, skill, experience, and qualification rows.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
        { attribute_name: 'skills', attribute_data_type: 'object[]', order: 2 },
        {
            attribute_name: 'experiences',
            attribute_data_type: 'object[]',
            order: 3,
        },
        {
            attribute_name: 'qualifications',
            attribute_data_type: 'object[]',
            order: 4,
        },
    ],
});

export function build_skill_passport(args: {
    records: Row[];
    skills: Row[];
    experiences: Row[];
    qualifications: Row[];
}): Row[] {
    const catalog = joinNames(asRows(args.skills), 'skill_name');
    const experienceByWorker = rowsByWorker(asRows(args.experiences));
    const qualificationByWorker = rowsByWorker(asRows(args.qualifications));
    const passports: Row[] = [];

    for (const worker of asRows(args.records)) {
        const workerId = readId(worker, 'worker_id');
        const trade = readText(worker, 'skill');
        const listed =
            catalog.length === 0 || catalog.split(', ').includes(trade)
                ? trade
                : `${trade} (unlisted)`;
        const experienceRows = experienceByWorker.get(workerId) ?? [];
        const qualificationRows = qualificationByWorker.get(workerId) ?? [];
        const qualificationSummary = joinNames(
            qualificationRows,
            'qualification_name',
        );

        passports.push({
            worker_id: workerId,
            trade,
            skill_summary: listed,
            experience_years: sumYears(experienceRows),
            qualification_summary:
                qualificationSummary.length > 0
                    ? qualificationSummary
                    : 'none recorded',
        });
    }

    return passports;
}

export const analyseSkillGapDefinition = definition({
    name: 'analyse_skill_gap',
    description:
        'Compare a career goal with the worker skill passport and role requirements. Levels are moderate, zero, or significant.',
    attributes: [
        { attribute_name: 'goals', attribute_data_type: 'object[]', order: 1 },
        {
            attribute_name: 'passports',
            attribute_data_type: 'object[]',
            order: 2,
        },
        {
            attribute_name: 'role_requirements',
            attribute_data_type: 'string',
            order: 3,
            default_quote_render: true,
        },
    ],
});

export function analyse_skill_gap(args: {
    goals: Row[];
    passports: Row[];
    role_requirements: unknown;
}): Row[] {
    const requirements = readRoleRequirements(args.role_requirements);
    const passports = new Map<number, Row>();

    for (const passport of asRows(args.passports)) {
        passports.set(readId(passport, 'worker_id'), passport);
    }

    const gaps: Row[] = [];

    for (const goal of asRows(args.goals)) {
        const workerId = readId(goal, 'worker_id');
        const goalName = readText(goal, 'goal');
        const requirement = requirements[goalName];
        const passport = passports.get(workerId);

        if (!requirement) {
            throw new Error(
                `analyse_skill_gap has no role requirement for goal=${goalName}`,
            );
        }

        if (!passport) {
            throw new Error(
                `analyse_skill_gap found no skill passport for worker_id=${workerId}`,
            );
        }

        const missing =
            requirement.missing_skills.length > 0
                ? requirement.missing_skills.join(', ')
                : 'none';

        gaps.push({
            worker_id: workerId,
            skill_passport_id: readId(passport, 'skill_passport_id'),
            career_goal_id: readId(goal, 'career_goal_id'),
            level: requirement.level,
            trade: readText(passport, 'trade'),
            summary: `${readText(passport, 'trade') || 'unspecified trade'} against ${requirement.target_role}. Missing: ${missing}.`,
        });
    }

    return gaps;
}

export const buildPathwayFromGapDefinition = definition({
    name: 'build_pathway_from_gap',
    description:
        'Turn a skill gap into one pathway and attach the matching NSQF qualification pack and counsellor.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
        {
            attribute_name: 'qualifications',
            attribute_data_type: 'object[]',
            order: 2,
            required: false,
        },
        {
            attribute_name: 'counsellors',
            attribute_data_type: 'object[]',
            order: 3,
            required: false,
        },
    ],
});

export function build_pathway_from_gap(args: {
    records: Row[];
    qualifications?: Row[];
    counsellors?: Row[];
}): Row[] {
    const qualifications = asRows(args.qualifications);
    const counsellors = asRows(args.counsellors);
    const pathways: Row[] = [];

    for (const gap of asRows(args.records)) {
        const level = readText(gap, 'level');
        const planned = GAP_PATHWAYS[level as keyof typeof GAP_PATHWAYS];
        const pathwayUse =
            LEVEL_PATHWAY_USE[level as keyof typeof LEVEL_PATHWAY_USE];

        if (!planned || !pathwayUse) {
            throw new Error(`build_pathway_from_gap cannot map level=${level}`);
        }

        const pack = pickQualification({
            rows: qualifications,
            pathwayUse,
            skill: readText(gap, 'trade'),
        });
        const sector = pack ? readText(pack, 'sector') : '';
        const title = pack ? readText(pack, 'job_role') : planned.title;

        pathways.push({
            worker_id: readId(gap, 'worker_id'),
            skill_gap_id: readId(gap, 'skill_gap_id'),
            pathway_kind: planned.pathway_kind,
            title,
            status: 'initial',
            summary: pack
                ? `${planned.summary} NSQF ${readText(pack, 'qp_code')} ${title}.`
                : planned.summary,
            qp_code: pack ? readText(pack, 'qp_code') : '',
            nsqf_level: pack ? readId(pack, 'nsqf_level') : 0,
            sector,
            counsellor_id: pickCounsellorId(counsellors, sector),
        });
    }

    return pathways;
}

export const buildPathwayStepsDefinition = definition({
    name: 'build_pathway_steps',
    description:
        'Expand each pathway into ordered steps. parent_id_field is the pathway primary key column to copy.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
        {
            attribute_name: 'parent_id_field',
            attribute_data_type: 'string',
            order: 2,
            required: false,
            default_value: 'worker_pathway_id',
            default_quote_render: true,
        },
    ],
});

export function build_pathway_steps(args: {
    records: Row[];
    parent_id_field?: string;
}): Row[] {
    const parentIdField = parentKey(args.parent_id_field);
    const steps: Row[] = [];

    for (const pathway of asRows(args.records)) {
        const kind = readText(pathway, 'pathway_kind');
        const planned = PATHWAY_STEPS[kind];

        if (!planned) {
            throw new Error(
                `build_pathway_steps has no steps for pathway_kind=${kind}`,
            );
        }

        for (let index = 0; index < planned.length; index += 1) {
            const step = planned[index];

            if (!step) {
                continue;
            }

            const qpCode = readText(pathway, 'qp_code');
            const detail =
                index === 0 && qpCode.length > 0
                    ? `${step.detail} Pack ${qpCode} at NSQF level ${readId(pathway, 'nsqf_level')}.`
                    : step.detail;

            steps.push({
                [parentIdField]: readId(pathway, parentIdField),
                step_order: index + 1,
                title: step.title,
                detail,
            });
        }
    }

    return steps;
}

export const scorePsychometricAssessmentDefinition = definition({
    name: 'score_psychometric_assessment',
    description:
        'Score dependent psychometric answers into creative, analytical, and enterprise signals.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
    ],
});

export function score_psychometric_assessment(args: { records: Row[] }): Row[] {
    const results: Row[] = [];

    for (const assessment of asRows(args.records)) {
        const prompts = readPrompts(assessment.answers);
        let creative = 0;
        let analytical = 0;
        let enterprise = 0;

        if (prompts[0] === 1) creative += 1;
        if (prompts[0] === 2) analytical += 1;
        if (prompts[0] === 0) enterprise += 1;
        if (prompts[1] === 1) creative += 1;
        if (prompts[1] === 2) analytical += 1;
        if (prompts[1] === 0) enterprise += 1;
        if (prompts[2] === 0) enterprise += 2;

        let recommended = 'employment';

        if (prompts[2] === 2) {
            recommended = 'higher_education';
        } else if (prompts[2] === 0) {
            recommended = 'self_employment';
        }

        results.push({
            assessment_id: readId(assessment, 'assessment_id'),
            dependent_id: readId(assessment, 'dependent_id'),
            creative: Math.round((creative / 2) * 100),
            analytical: Math.round((analytical / 2) * 100),
            enterprise: Math.round((enterprise / 4) * 100),
            recommended_pathway: recommended,
        });
    }

    return results;
}

export const buildDependentPathwaysDefinition = definition({
    name: 'build_dependent_pathways',
    description:
        'Emit three pathway rows from one assessment result and attach an NSQF pack for each.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
        {
            attribute_name: 'qualifications',
            attribute_data_type: 'object[]',
            order: 2,
            required: false,
        },
        {
            attribute_name: 'counsellors',
            attribute_data_type: 'object[]',
            order: 3,
            required: false,
        },
    ],
});

export function build_dependent_pathways(args: {
    records: Row[];
    qualifications?: Row[];
    counsellors?: Row[];
}): Row[] {
    const qualifications = asRows(args.qualifications);
    const counsellors = asRows(args.counsellors);
    const pathways: Row[] = [];

    for (const result of asRows(args.records)) {
        for (const planned of DEPENDENT_PATHWAYS) {
            const pack = pickQualification({
                rows: qualifications,
                pathwayUse: planned.pathway_kind,
            });
            const sector = pack ? readText(pack, 'sector') : '';
            const title = pack ? readText(pack, 'job_role') : planned.title;

            pathways.push({
                dependent_id: readId(result, 'dependent_id'),
                assessment_result_id: readId(result, 'assessment_result_id'),
                pathway_kind: planned.pathway_kind,
                title,
                status: 'initial',
                chosen: false,
                summary: `${planned.summary} Recommended signal: ${readText(result, 'recommended_pathway')}.`,
                qp_code: pack ? readText(pack, 'qp_code') : '',
                nsqf_level: pack ? readId(pack, 'nsqf_level') : 0,
                sector,
                counsellor_id: pickCounsellorId(counsellors, sector),
            });
        }
    }

    return pathways;
}

export const buildOpportunityFromPathwayDefinition = definition({
    name: 'build_opportunity_from_pathway',
    description:
        'Copy final pathways into opportunity rows. sdms_url is the SDMS redirect.',
    attributes: [
        {
            attribute_name: 'records',
            attribute_data_type: 'object[]',
            order: 1,
        },
        {
            attribute_name: 'parent_id_field',
            attribute_data_type: 'string',
            order: 2,
            required: false,
            default_value: 'worker_pathway_id',
            default_quote_render: true,
        },
    ],
});

export function build_opportunity_from_pathway(args: {
    records: Row[];
    parent_id_field?: string;
}): Row[] {
    const parentIdField = parentKey(args.parent_id_field);
    const opportunities: Row[] = [];

    for (const pathway of asRows(args.records)) {
        if (readText(pathway, 'status') !== 'final') {
            continue;
        }

        const pathwayKind = readText(pathway, 'pathway_kind');
        const pathwayId = readId(pathway, parentIdField);
        const kind = opportunityKind(pathwayKind);

        opportunities.push({
            [parentIdField]: pathwayId,
            title: readText(pathway, 'title'),
            kind,
            sdms_url: `https://sdms.gov.in/redirect?pathway=${pathwayKind}&pathway_id=${pathwayId}`,
            summary: readText(pathway, 'summary'),
            qp_code: readText(pathway, 'qp_code'),
            nsqf_level: readId(pathway, 'nsqf_level'),
        });
    }

    return opportunities;
}
