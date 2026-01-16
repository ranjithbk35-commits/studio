"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { ShieldCheck, UtensilsCrossed, Thermometer } from "lucide-react";

export function SafetyDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Food Safety Guidelines</DialogTitle>
          <DialogDescription>
            Please review these guidelines before handling and transporting donations.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex items-start gap-4">
            <Thermometer className="h-8 w-8 text-primary mt-1" />
            <div>
              <h4 className="font-semibold">Temperature Control</h4>
              <p className="text-sm text-muted-foreground">
                Keep cold foods below 40°F (4°C) and hot foods above 140°F (60°C). Use insulated bags or containers during transport.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <UtensilsCrossed className="h-8 w-8 text-primary mt-1" />
            <div>
              <h4 className="font-semibold">Prevent Cross-Contamination</h4>
              <p className="text-sm text-muted-foreground">
                Separate raw meat, poultry, and seafood from ready-to-eat foods. Use separate containers and clean hands and surfaces frequently.
              </p>
            </div>
          </div>
           <div className="flex items-start gap-4">
            <ShieldCheck className="h-8 w-8 text-primary mt-1" />
            <div>
              <h4 className="font-semibold">Personal Hygiene</h4>
              <p className="text-sm text-muted-foreground">
                Wash hands thoroughly with soap and water before and after handling food. Wear clean clothing and avoid handling food if you are sick.
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button">I Understand</Button>
            </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
