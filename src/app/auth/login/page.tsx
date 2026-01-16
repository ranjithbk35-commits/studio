"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState("donor");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    let returnTo = searchParams.get("returnTo");

    if (!returnTo) {
      returnTo = role === 'donor' ? '/donor/dashboard' : '/collector/dashboard';
    }
    
    // For this mock, we assume the user is successfully logged in.
    router.push(returnTo);
  };

  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold font-headline">Welcome Back</h1>
        <p className="text-balance text-muted-foreground">
          Sign in to continue to FoodConnect
        </p>
      </div>

      <Tabs defaultValue="donor" className="w-full" onValueChange={setRole}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="donor">I'm a Donor</TabsTrigger>
          <TabsTrigger value="collector">I'm a Collector</TabsTrigger>
        </TabsList>
        <TabsContent value="donor">
            <form onSubmit={handleLogin} className="grid gap-4 pt-4">
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        defaultValue="donor@example.com"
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
                    <Input id="password-donor" type="password" required defaultValue="password" />
                </div>
                <Button type="submit" className="w-full">
                    Login
                </Button>
            </form>
        </TabsContent>
        <TabsContent value="collector">
             <form onSubmit={handleLogin} className="grid gap-4 pt-4">
                <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="123-456-7890"
                        required
                        defaultValue="098-765-4321"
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
                    <Input id="password-collector" type="password" required defaultValue="password" />
                </div>
                <Button type="submit" className="w-full">
                    Login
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
    </>
  );
}
