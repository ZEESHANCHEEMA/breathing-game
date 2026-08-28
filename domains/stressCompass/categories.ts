export const STRESS_COMPASS_CATEGORIES = [
    'WORK_CAREER',
    'RELATIONSHIPS_BELONGING',
    'MONEY_SECURITY',
    'HEALTH_BODY',
    'TIME_CONTROL',
    'SELF_WORTH_IDENTITY',
    'CHANGE_UNCERTAINTY',
    'ENVIRONMENT_OVERSTIMULATION',
    'FAMILY_RESPONSIBILITY',
    'PURPOSE_MEANING',
] as const;

export type StressCompassCategory =
    (typeof STRESS_COMPASS_CATEGORIES)[number];

export const STRESS_COMPASS_CATEGORY_LABELS: Record<
    StressCompassCategory,
    string
> = {
    WORK_CAREER: 'Work & Career',
    RELATIONSHIPS_BELONGING: 'Relationships & Belonging',
    MONEY_SECURITY: 'Money & Security',
    HEALTH_BODY: 'Health & Body',
    TIME_CONTROL: 'Time & Control',
    SELF_WORTH_IDENTITY: 'Self-Worth & Identity',
    CHANGE_UNCERTAINTY: 'Change & Uncertainty',
    ENVIRONMENT_OVERSTIMULATION: 'Environment & Overstimulation',
    FAMILY_RESPONSIBILITY: 'Family & Responsibility',
    PURPOSE_MEANING: 'Purpose & Meaning',
};

export const CHALLENGE_DURATION_DAYS = 28;
export const REVEAL_DAY = 29;


