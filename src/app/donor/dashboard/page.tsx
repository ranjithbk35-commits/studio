import { DonationsTable } from "@/components/donor/donations-table";
import { NewDonationDialog } from "@/components/donor/new-donation-dialog";

export default function DonorDashboard() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">My Donations</h1>
        <div className="ml-auto flex items-center gap-2">
            <NewDonationDialog />
        </div>
      </div>
      <div
        className="flex flex-1 items-start justify-center rounded-lg border border-dashed shadow-sm"
      >
        <DonationsTable />
      </div>
    </>
  );
}
