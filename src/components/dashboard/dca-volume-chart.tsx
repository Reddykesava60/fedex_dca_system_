"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DCAVolumeChartProps {
    data: Array<{
        dca_assigned: string;
        total_amount: number;
        cases_assigned: number;
    }>;
}

export function DCAVolumeChart({ data }: DCAVolumeChartProps) {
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
            <h3 className="text-lg font-semibold mb-2 text-[#4D148C]">DCA Assignment & Load</h3>
            <p className="text-sm text-gray-600 mb-4">Assigned Volume per DCA</p>

            {!data || data.length === 0 ? (
                <div className="flex items-center justify-center h-[250px] text-gray-400">
                    No data available
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis
                            dataKey="dca_assigned"
                            tick={{ fill: '#5F5F5F', fontSize: 12 }}
                            angle={-45}
                            textAnchor="end"
                            height={80}
                        />
                        <YAxis
                            tick={{ fill: '#5F5F5F' }}
                            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip
                            formatter={(value: number, name: string) => {
                                if (name === 'Assigned Volume ($)') {
                                    return formatCurrency(value);
                                }
                                return value;
                            }}
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
                        />
                        <Legend />
                        <Bar
                            dataKey="total_amount"
                            fill="#FF6200"
                            name="Assigned Volume ($)"
                            radius={[8, 8, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
