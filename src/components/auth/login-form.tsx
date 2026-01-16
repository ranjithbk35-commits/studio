"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { signInWithEmail } from "@/lib/firebase/auth";
import { useAuth } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import type { User } from "@/lib/types";


export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { firestore } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    if (!firestore) {
      toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Firebase is not initialized. Please try again later.",
      });
      setIsLoading(false);
      return;
    }

    try {
      const userCredential = await signInWithEmail(email, password);
      const user = userCredential.user;

      const userDocRef = doc(firestore, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userProfile = userDoc.data() as User;
        const userRole = userProfile.role;

        let returnTo = searchParams.get("returnTo");
        if (!returnTo) {
          returnTo = userRole === 'donor' ? '/donor/dashboard' : '/collector/dashboard';
        }
        router.push(returnTo);
      } else {
        throw new Error("User profile not found.");
      }

    } catch (error: any) {
      console.error("Login failed:", error);
      let description = "Invalid credentials. Please try again.";
      if (error.message === "User profile not found.") {
        description = "Your user profile could not be found. Please contact support.";
      }
      toast({
        variant: "destructive",
        title: "Login Failed",
        description,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <Tabs defaultValue="donor" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="donor">I'm a Donor</TabsTrigger>
          <TabsTrigger value="collector">I'm a Collector</TabsTrigger>
        </TabsList>
        <TabsContent value="donor">
            <form onSubmit={handleLogin} className="grid gap-4 pt-4">
                <div className="grid gap-2">
                    <Label htmlFor="email-donor">Email</Label>
                    <Input
                        id="email-donor"
                        name="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        defaultValue="donor@example.com"
                        suppressHydrationWarning
                    />
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center">
                        <Label htmlFor="password-donor">Password</Label>
                        <Link
                            href="#"
                            className="ml-auto inline-block text-sm underline"
                        >
                            Forgot your password?
                        </Link>
                    </div>
                    <Input id="password-donor" name="password" type="password" required defaultValue="password" suppressHydrationWarning />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                </Button>
            </form>
        </TabsContent>
        <TabsContent value="collector">
             <form onSubmit={handleLogin} className="grid gap-4 pt-4">
                <div className="grid gap-2">
                    <Label htmlFor="email-collector">Email</Label>
                    <Input
                        id="email-collector"
                        name="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        defaultValue="collector@example.com"
                        suppressHydrationWarning
                    />
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center">
                        <Label htmlFor="password-collector">Password</Label>
                        <Link
                            href="#"
                            className="ml-auto inline-block text-sm underline"
                        >
                            Forgot your password?
                        </Link>
                    </div>
                    <Input id="password-collector" name="password" type="password" required defaultValue="password" suppressHydrationWarning />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Logging in..." : "Login"}
                </Button>
            </form>
        </TabsContent>
      </Tabs>
      
      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className="underline">
          Sign up
        </Link>
      </div>
    </div>
  );
}
