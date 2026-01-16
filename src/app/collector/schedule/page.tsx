import { ScheduleForm } from "@/components/collector/schedule-form";

export default function SchedulePage() {
    return (
        <>
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Automated Pickup Scheduling</h1>
            </div>
            <div className="flex flex-1 items-start justify-center rounded-lg border border-dashed shadow-sm p-4 mt-4">
                <ScheduleForm />
            </div>
        </>
    )
}