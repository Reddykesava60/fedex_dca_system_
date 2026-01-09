/**
 * Smart DCA Assignment System
 * Ported from fedex_dca_system with intelligent routing logic
 */

export interface DCA {
    name: string;
    region: 'North' | 'South' | 'East' | 'West';
    specialty: 'High' | 'General' | 'Low';
    performance: number; // 0.0 to 1.0
}

// Mock Database of DCAs with regional coverage and specialties
export const DCAS: DCA[] = [
    { name: "Alpha Collections", region: "North", specialty: "High", performance: 0.85 },
    { name: "Beta Recovery", region: "South", specialty: "General", performance: 0.72 },
    { name: "Gamma Partners", region: "East", specialty: "High", performance: 0.78 },
    { name: "Delta Agency", region: "West", specialty: "Low", performance: 0.65 },
    { name: "Epsilon Group", region: "North", specialty: "General", performance: 0.70 },
    { name: "Zeta Solutions", region: "East", specialty: "Low", performance: 0.60 },
];

export class DCAAssigner {
    /**
     * Assign a DCA based on Region and Predicted Recovery Likelihood
     * Uses intelligent routing rules from fedex_dca_system
     */
    static assignCase(caseData: {
        region: string;
        recovery_likelihood: 'High' | 'Medium' | 'Low';
    }): string {
        const { region, recovery_likelihood } = caseData;
        let candidates: DCA[] = [];

        // Rule 1: High potential → Top performers in Region (performance > 0.75)
        if (recovery_likelihood === 'High') {
            candidates = DCAS.filter(
                d => d.region === region && d.performance > 0.75
            );

            // Fallback: Any DCA in region
            if (candidates.length === 0) {
                candidates = DCAS.filter(d => d.region === region);
            }
        }

        // Rule 2: Low potential (Difficult) → Specialists in handling tough cases
        else if (recovery_likelihood === 'Low') {
            candidates = DCAS.filter(
                d => d.specialty === 'Low' && d.region === region
            );

            // Fallback: Any DCA in region
            if (candidates.length === 0) {
                candidates = DCAS.filter(d => d.region === region);
            }
        }

        // Rule 3: Medium → General pool in Region
        else {
            candidates = DCAS.filter(d => d.region === region);
        }

        // Final Fallback: If no match in region, use all DCAs
        if (candidates.length === 0) {
            candidates = DCAS;
        }

        // Load Balancing: Random selection among candidates
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        return chosen.name;
    }

    /**
     * Get all available DCAs
     */
    static getAllDCAs(): DCA[] {
        return DCAS;
    }

    /**
     * Get DCAs by region
     */
    static getDCAsByRegion(region: string): DCA[] {
        return DCAS.filter(d => d.region === region);
    }

    /**
     * Get DCA performance rating
     */
    static getDCAPerformance(dcaName: string): number | null {
        const dca = DCAS.find(d => d.name === dcaName);
        return dca ? dca.performance : null;
    }
}
