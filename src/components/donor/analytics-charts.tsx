"use client"

import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, ResponsiveContainer, Legend, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", donations: 186 },
  { month: "February", donations: 305 },
  { month: "March", donations: 237 },
  { month: "April", donations: 73 },
  { month: "May", donations: 209 },
  { month: "June", donations: 214 },
]
const chartConfig = {
  donations: {
    label: "Donations",
    color: "hsl(var(--primary))",
  },
}

const pieData = [
    { name: 'Cooked Meals', value: 400, fill: 'hsl(var(--chart-1))' },
    { name: 'Packaged Goods', value: 300, fill: 'hsl(var(--chart-2))' },
    { name: 'Raw Ingredients', value: 300, fill: 'hsl(var(--chart-3))' },
    { name: 'Bakery', value: 200, fill: 'hsl(var(--chart-4))' },
  ];

export function AnalyticsCharts() {
  return (
    <div className="w-full grid gap-4 md:grid-cols-2">
        <Card>
        <CardHeader>
            <CardTitle>Monthly Donations</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="month"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                />
                 <ChartTooltipContent />
                <Bar dataKey="donations" fill="var(--color-donations)" radius={4} />
            </BarChart>
            </ChartContainer>
        </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Donation Breakdown by Type</CardTitle>
                <CardDescription>A look at the types of food you've donated.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={{}} className="min-h-[200px] w-full">
                    <PieChart>
                         <Tooltip content={<ChartTooltipContent hideLabel />} />
                        <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label />
                        <Legend />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    </div>
  )
}
