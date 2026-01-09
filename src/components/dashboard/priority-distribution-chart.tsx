"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PriorityDistributionChartProps {
    data: {
        High: number;
        Medium: number;
        Low: number;
    };
}

const COLORS = {
    High: '#00cc96',    // Green - Easy to recover
    Medium: '#ffcc00',  // Yellow - Moderate difficulty
    Low: '#ef553b',     // Red - Difficult to recover
};

export function PriorityDistributionChart({ data }: PriorityDistributionChartProps) {
    const chartData = [
        { name: 'High', value: data.High, color: COLORS.High },
        { name: 'Medium', value: data.Medium, color: COLORS.Medium },
        { name: 'Low', value: data.Low, color: COLORS.Low },
    ];

    const total = data.High + data.Medium + data.Low;

    return (
        <div className="w-full h-[350px] bg-white rounded-lg shadow p-4">
            <h3 className="text-lg font-semibold mb-2 text-[#4D148C]">Priority Distribution</h3>
            <p className="text-sm text-gray-600 mb-4">Cases by Recovery Likelihood</p>

            {total === 0 ? (
                <div className="flex items-center justify-center h-[250px] text-gray-400">
                    No data available
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${value} cases`} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
