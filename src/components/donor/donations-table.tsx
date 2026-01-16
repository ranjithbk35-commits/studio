import { useState, useEffect } from "react";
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
import { Timestamp } from "firebase/firestore";

const statusVariant: Record<DonationStatus, "default" | "secondary" | "destructive" | "outline"> = {
    pending: "secondary",
    scheduled: "outline",
    collected: "default",
    cancelled: "destructive",
    expired: "destructive"
}

interface DonationsTableProps {
  donations: Donation[];
  onEdit: (donation: Donation) => void;
  onCancel: (donationId: string) => void;
}

function DonationTableRow({ donation, onEdit, onCancelClick }: { donation: Donation, onEdit: (d: Donation) => void, onCancelClick: (d: Donation) => void }) {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    if (donation.createdAt) {
      const date = donation.createdAt instanceof Timestamp 
        ? donation.createdAt.toDate() 
        : new Date(donation.createdAt as string);
      setFormattedDate(format(date, "PPP"));
    }
  }, [donation.createdAt]);

  return (
    <TableRow>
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
            <Package className="h-8 w-8 text-muted-foreground" />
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
        {donation.pickupAddress.street}
      </TableCell>
      <TableCell className="hidden md:table-cell">
        {formattedDate}
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost" disabled={donation.status !== 'pending'}>
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => onEdit(donation)}>Edit</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onCancelClick(donation)} className="text-destructive focus:bg-destructive/10 focus:text-destructive">Cancel</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}


export function DonationsTable({ donations, onEdit, onCancel }: DonationsTableProps) {
  const [cancelAlertOpen, setCancelAlertOpen] = useState(false);
  const [donationToCancel, setDonationToCancel] = useState<Donation | null>(null);

  const handleCancelClick = (donation: Donation) => {
    setDonationToCancel(donation);
    setCancelAlertOpen(true);
  };

  const handleConfirmCancel = () => {
    if (donationToCancel && donationToCancel.id) {
      onCancel(donationToCancel.id);
    }
    setCancelAlertOpen(false);
    setDonationToCancel(null);
  };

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
    <>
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
                <TableHead className="hidden md:table-cell">Location</TableHead>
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
                <DonationTableRow 
                  key={donation.id} 
                  donation={donation} 
                  onEdit={onEdit} 
                  onCancelClick={handleCancelClick} 
                />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AlertDialog open={cancelAlertOpen} onOpenChange={setCancelAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently cancel your
              donation.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Back</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmCancel}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Confirm Cancel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
