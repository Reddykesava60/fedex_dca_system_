"use server";

import { DCAAssigner } from '@/lib/dca-assigner';
import { db } from '@/lib/db';
import { cases } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

/**
 * Assign a DCA to a single case using smart assignment algorithm
 * Note: Uses priorityScore as proxy for recovery_likelihood
 * High priority (>70) = High likelihood, Medium (40-70) = Medium, Low (<40) = Low
 */
export async function assignDCAToCase(caseId: string) {
    try {
        // Get case details
        const caseData = await db.query.cases.findFirst({
            where: eq(cases.id, caseId),
        });

        if (!caseData) {
            return { success: false, error: 'Case not found' };
        }

        // Map priorityScore to recovery_likelihood
        const priorityScore = caseData.priorityScore || 50;
        let recovery_likelihood: 'High' | 'Medium' | 'Low';
        if (priorityScore > 70) {
            recovery_likelihood = 'High';
        } else if (priorityScore >= 40) {
            recovery_likelihood = 'Medium';
        } else {
            recovery_likelihood = 'Low';
        }

        // Use a default region if not available (can be enhanced later)
        // For now, distribute evenly across regions
        const regions = ['North', 'South', 'East', 'West'];
        const region = regions[Math.floor(Math.random() * regions.length)];

        // Assign DCA using smart algorithm from fedex_dca_system
        const assignedDCA = DCAAssigner.assignCase({
            region,
            recovery_likelihood,
        });

        // Update case in database using correct field name
        await db.update(cases)
            .set({
                assignedDcaId: assignedDCA,
                updatedAt: new Date(),
            })
            .where(eq(cases.id, caseId));

        // Revalidate relevant paths
        revalidatePath('/cases');
        revalidatePath('/');

        return { success: true, dca: assignedDCA };
    } catch (error) {
        console.error('Error assigning DCA:', error);
        return { success: false, error: 'Failed to assign DCA' };
    }
}

/**
 * Bulk assign DCAs to multiple cases
 */
export async function bulkAssignDCAs(caseIds: string[]) {
    try {
        const results = await Promise.all(
            caseIds.map(id => assignDCAToCase(id))
        );

        const successCount = results.filter(r => r.success).length;
        const failureCount = results.length - successCount;

        revalidatePath('/cases');
        revalidatePath('/');

        return {
            success: true,
            total: results.length,
            succeeded: successCount,
            failed: failureCount,
            results
        };
    } catch (error) {
        console.error('Error in bulk assignment:', error);
        return { success: false, error: 'Bulk assignment failed' };
    }
}

/**
 * Reassign a case to a different DCA
 */
export async function reassignDCA(caseId: string, newDCA: string) {
    try {
        await db.update(cases)
            .set({
                assignedDcaId: newDCA,
                updatedAt: new Date(),
            })
            .where(eq(cases.id, caseId));

        revalidatePath('/cases');
        revalidatePath('/');

        return { success: true, dca: newDCA };
    } catch (error) {
        console.error('Error reassigning DCA:', error);
        return { success: false, error: 'Failed to reassign DCA' };
    }
}

/**
 * Get all available DCAs
 */
export async function getAvailableDCAs() {
    return DCAAssigner.getAllDCAs();
}
