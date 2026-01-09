"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface RegionalAllocationChartProps {
    data: Array<{
        region: string;
        total_amount: number;
        case_count?: number;
    }>;
}

export function RegionalAllocationChart({ data }: RegionalAllocationChartProps) {
    // Format currency for tooltip
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="w-full h-[350px] bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-2 text-[#4D148C]">Regional Allocation</h3>
            <p className="text-sm text-gray-600 mb-4">Total Debt by Region</p>

            {!data || data.length === 0 ? (
                <div className="flex items-center justify-center h-[250px] text-gray-400">
                    No data available
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis
                            dataKey="region"
                            tick={{ fill: '#5F5F5F' }}
                        />
                        <YAxis
                            tick={{ fill: '#5F5F5F' }}
                            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip
                            formatter={(value: number) => formatCurrency(value)}
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
                        />
                        <Legend />
                        <Bar
                            dataKey="total_amount"
                            fill="#4D148C"
                            name="Total Debt"
                            radius={[8, 8, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
