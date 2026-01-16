import { AnalyticsCharts } from "@/components/donor/analytics-charts";

export default function AnalyticsPage() {
    return (
        <>
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl font-headline">My Impact</h1>
            </div>
            <div className="flex flex-1 items-start justify-center rounded-lg border border-dashed shadow-sm p-4">
               <AnalyticsCharts />
            </div>
        </>
    )
}
