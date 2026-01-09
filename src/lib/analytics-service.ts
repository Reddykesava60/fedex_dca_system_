/**
 * Analytics Service
 * Ported from fedex_dca_system for calculating DCA performance and metrics
 */

export interface Case {
    case_id?: string;
    id?: string;
    dca_assigned?: string;
    amount_owed?: number;
    amount?: number;
    confidence_score?: number;
    recovery_likelihood?: string;
    region?: string;
    status?: string;
}

export interface DCAPerformance {
    dca_assigned: string;
    cases_assigned: number;
    total_amount: number;
    avg_likelihood_score: number;
}

export interface RegionalMetrics {
    region: string;
    total_amount: number;
    case_count: number;
}

export interface PriorityDistribution {
    High: number;
    Medium: number;
    Low: number;
}

export class AnalyticsService {
    /**
     * Calculate DCA performance metrics
     * Groups cases by DCA and calculates assignment volume and scores
     */
    static calculateDCAPerformance(cases: Case[]): DCAPerformance[] {
        if (!cases || cases.length === 0) return [];

        // Group by DCA
        const dcaMap = new Map<string, {
            count: number;
            totalAmount: number;
            totalScore: number;
        }>();

        cases.forEach(c => {
            const dca = c.dca_assigned;
            if (!dca) return;

            if (!dcaMap.has(dca)) {
                dcaMap.set(dca, { count: 0, totalAmount: 0, totalScore: 0 });
            }

            const stats = dcaMap.get(dca)!;
            stats.count++;
            stats.totalAmount += c.amount_owed || c.amount || 0;
            stats.totalScore += c.confidence_score || 0;
        });

        // Convert to array and calculate averages
        return Array.from(dcaMap.entries()).map(([dca, stats]) => ({
            dca_assigned: dca,
            cases_assigned: stats.count,
            total_amount: stats.totalAmount,
            avg_likelihood_score: stats.count > 0 ? stats.totalScore / stats.count : 0,
        }));
    }

    /**
     * Calculate regional metrics
     * Groups cases by region and calculates totals
     */
    static calculateRegionalMetrics(cases: Case[]): RegionalMetrics[] {
        if (!cases || cases.length === 0) return [];

        const regionMap = new Map<string, {
            totalAmount: number;
            count: number;
        }>();

        cases.forEach(c => {
            const region = c.region || 'Unknown';

            if (!regionMap.has(region)) {
                regionMap.set(region, { totalAmount: 0, count: 0 });
            }

            const stats = regionMap.get(region)!;
            stats.totalAmount += c.amount_owed || c.amount || 0;
            stats.count++;
        });

        return Array.from(regionMap.entries()).map(([region, stats]) => ({
            region,
            total_amount: stats.totalAmount,
            case_count: stats.count,
        }));
    }

    /**
     * Calculate priority distribution
     * Counts cases by recovery likelihood
     */
    static calculatePriorityDistribution(cases: Case[]): PriorityDistribution {
        const distribution: PriorityDistribution = {
            High: 0,
            Medium: 0,
            Low: 0,
        };

        cases.forEach(c => {
            const likelihood = c.recovery_likelihood as keyof PriorityDistribution;
            if (likelihood && distribution.hasOwnProperty(likelihood)) {
                distribution[likelihood]++;
            }
        });

        return distribution;
    }

    /**
     * Calculate summary statistics
     */
    static calculateSummaryStats(cases: Case[]) {
        if (!cases || cases.length === 0) {
            return {
                total_cases: 0,
                total_amount: 0,
                avg_amount: 0,
                avg_confidence: 0,
            };
        }

        const totalAmount = cases.reduce((sum, c) => sum + (c.amount_owed || c.amount || 0), 0);
        const totalConfidence = cases.reduce((sum, c) => sum + (c.confidence_score || 0), 0);

        return {
            total_cases: cases.length,
            total_amount: totalAmount,
            avg_amount: totalAmount / cases.length,
            avg_confidence: totalConfidence / cases.length,
        };
    }

    /**
     * Get high priority cases
     */
    static getHighPriorityCases(cases: Case[]): Case[] {
        return cases.filter(c => c.recovery_likelihood === 'High');
    }

    /**
     * Get cases by status
     */
    static getCasesByStatus(cases: Case[], status: string): Case[] {
        return cases.filter(c => c.status === status);
    }
}
