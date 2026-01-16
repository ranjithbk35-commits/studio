"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"donor" | "collector">("donor");

  const handleRegister = (event: React.FormEvent) => {
    event.preventDefault();
    // Mock registration logic
    // In a real app, you'd call Firebase auth to create a user,
    // then create a user document in Firestore with the selected role.
    
    // For this mock, we redirect to login after "registration".
    router.push("/auth/login");
  };

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold font-headline">Create an Account</h1>
        <p className="text-balance text-muted-foreground">
          Join our community and start making a difference today.
        </p>
      </div>
      <form onSubmit={handleRegister} className="grid gap-4">
        <div className="grid gap-2">
            <Label>I am a...</Label>
            <RadioGroup defaultValue={role} onValueChange={(value) => setRole(value as "donor" | "collector")} className="flex gap-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="donor" id="role-donor" />
                    <Label htmlFor="role-donor">Donor</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="collector" id="role-collector" />
                    <Label htmlFor="role-collector">Collector</Label>
                </div>
            </RadioGroup>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="full-name">Full Name</Label>
          <Input id="full-name" placeholder="Jane Doe" required />
        </div>
        
        {role === "donor" && (
            <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                />
            </div>
        )}

        <div className="grid gap-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="123-456-7890" required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
       
        <Button type="submit" className="w-full">
          Create an account
        </Button>
      </form>
      <div className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link href="/auth/login" className="underline">
          Sign in
        </Link>
      </div>
    </>
  );
}
