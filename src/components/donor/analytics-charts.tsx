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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { LineChart } from "lucide-react"

// NOTE: The charts are now using static data. 
// To make them dynamic, you would fetch and aggregate data from Firestore.

const chartData = [
  { month: "January", donations: 18 },
  { month: "February", donations: 35 },
  { month: "March", donations: 27 },
  { month: "April", donations: 7 },
  { month: "May", donations: 29 },
  { month: "June", donations: 24 },
]
const chartConfig = {
  donations: {
    label: "Donations",
    color: "hsl(var(--primary))",
  },
}

const pieData = [
    { name: 'Cooked Meals', value: 40, fill: 'hsl(var(--chart-1))' },
    { name: 'Packaged Goods', value: 30, fill: 'hsl(var(--chart-2))' },
    { name: 'Raw Ingredients', value: 30, fill: 'hsl(var(--chart-3))' },
    { name: 'Bakery', value: 20, fill: 'hsl(var(--chart-4))' },
  ];

export function AnalyticsCharts() {
  return (
    <div className="w-full grid gap-4">
      <Alert>
        <LineChart className="h-4 w-4" />
        <AlertTitle>Note</AlertTitle>
        <AlertDescription>
          The analytics below are currently based on static data. To reflect your actual impact, these charts should be connected to your live donation data in Firestore.
        </AlertDescription>
      </Alert>
      <div className="grid gap-4 md:grid-cols-2">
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
    </div>
  )
}
