"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { signUpWithEmail } from "@/lib/firebase/auth";
import { UserRole } from "@/lib/types";

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [role, setRole] = useState<UserRole>("donor");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const fullName = formData.get("full-name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const password = formData.get("password") as string;

    try {
      await signUpWithEmail({
        email,
        password,
        fullName,
        phone,
        role,
      });

      toast({
        title: "Account Created!",
        description: "You have been successfully registered. Please log in.",
      });
      router.push("/auth/login");

    } catch (error: any) {
      console.error("Registration failed:", error);
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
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
            <RadioGroup defaultValue={role} onValueChange={(value) => setRole(value as UserRole)} className="flex gap-4">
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
          <Input id="full-name" name="full-name" placeholder="Jane Doe" required />
        </div>
        
        <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                required
            />
        </div>

        <div className="grid gap-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" name="phone" type="tel" placeholder="123-456-7890" required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required />
        </div>
       
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Create an account"}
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
