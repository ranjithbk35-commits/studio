import {
  MoreHorizontal,
  Package,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import type { Donation, DonationStatus } from "@/lib/types";

const statusVariant: Record<DonationStatus, "default" | "secondary" | "destructive" | "outline"> = {
    pending: "secondary",
    scheduled: "outline",
    collected: "default",
    cancelled: "destructive",
    expired: "destructive"
}


export function DonationsTable({ donations }: { donations: Donation[] }) {
  if (!donations || donations.length === 0) {
    return (
      <Card className="w-full border-0">
        <CardHeader>
          <CardTitle>Donation History</CardTitle>
          <CardDescription>
            A list of all your food donations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center p-8 h-[400px]">
            <Package className="w-16 h-16 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No donations yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Make your first donation to see it here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full border-0">
      <CardHeader>
        <CardTitle>Donation History</CardTitle>
        <CardDescription>
          A list of all your food donations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Image</span>
              </TableHead>
              <TableHead>Food Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Quantity</TableHead>
              <TableHead className="hidden md:table-cell">
                Donated On
              </TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {donations.map((donation) => (
              <TableRow key={donation.donationId}>
                <TableCell className="hidden sm:table-cell">
                  {donation.images && donation.images.length > 0 ? (
                    <img
                      alt="Donation image"
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={donation.images[0]}
                      width="64"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-16 w-16 bg-muted rounded-md">
                        <Package className="h-8 w-8 text-muted-foreground"/>
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium capitalize">{donation.foodType}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[donation.status]} className="capitalize">
                    {donation.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell capitalize">
                  {donation.quantity} {donation.unit}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {format(donation.createdAt, "PPP")}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
