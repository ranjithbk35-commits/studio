import { DonationsView } from "@/components/collector/donations-view";

export default function CollectorDashboard() {
  return (
    <div className="flex flex-col gap-4 h-full">
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl font-headline">Available Donations</h1>
        </div>
        <div className="flex-1 rounded-lg shadow-sm -m-4 md:-m-6">
            <DonationsView />
        </div>
    </div>
  );
}
