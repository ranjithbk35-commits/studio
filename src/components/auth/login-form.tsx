"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { signInWithEmail, signInWithGoogle, signInWithTwitter } from "@/lib/firebase/auth";
import { useAuth } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import type { User } from "@/lib/types";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.36 1.48-4.3 1.48-3.62 0-6.57-3-6.57-6.6s2.95-6.6 6.57-6.6c1.98 0 3.22.77 4.14 1.64l2.55-2.54C18.1 1.85 15.6.8 12.48.8 7.33.8 3.5 4.6 3.5 9.6s3.83 8.8 8.98 8.8c2.43 0 4.38-.8 5.86-2.26 1.5-1.48 2.04-3.5 2.04-5.54 0-.6-.05-1.1-.14-1.64H12.48z" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { firestore } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const redirectUser = (userProfile: User) => {
    const userRole = userProfile.role;
    let returnTo = searchParams.get("returnTo");
    if (!returnTo) {
      returnTo = userRole === 'donor' ? '/donor/dashboard' : '/collector/dashboard';
    }
    router.push(returnTo);
  };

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
        redirectUser(userProfile);
      } else {
        throw new Error("User profile not found.");
      }

    } catch (error: any) {
      console.error("Login failed:", error);
      let description = "Invalid credentials. Please try again.";
      if (error.code === 'auth/invalid-credential') {
        description = "Invalid email or password. Please try again.";
      } else if (error.message === "User profile not found.") {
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

  const handleSocialLogin = async (provider: 'google' | 'twitter') => {
    setIsLoading(true);
    try {
      const signInFn = provider === 'google' ? signInWithGoogle : signInWithTwitter;
      const userCredential = await signInFn();
      const user = userCredential.user;

      const userDocRef = doc(firestore, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userProfile = userDoc.data() as User;
        redirectUser(userProfile);
      } else {
        throw new Error("User profile not found after social sign-in.");
      }
    } catch (error: any) {
      console.error(`${provider} login failed:`, error);
      let description = `Could not sign in with ${provider}. Please try again.`;
      if (error.code === 'auth/account-exists-with-different-credential') {
        description = `An account already exists with the same email address but different sign-in credentials. Try signing in with the original method.`;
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
      <form onSubmit={handleLogin} className="grid gap-4 pt-4">
          <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  suppressHydrationWarning={true}
              />
          </div>
          <div className="grid gap-2">
              <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                      href="#"
                      className="ml-auto inline-block text-sm underline"
                  >
                      Forgot your password?
                  </Link>
              </div>
              <Input id="password" name="password" type="password" required suppressHydrationWarning={true} />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading} suppressHydrationWarning={true}>
              {isLoading ? "Logging in..." : "Login"}
          </Button>
      </form>
      
      <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
              Or continue with
              </span>
          </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={() => handleSocialLogin('google')} disabled={isLoading}>
              <GoogleIcon className="mr-2 h-4 w-4" />
              Google
          </Button>
          <Button variant="outline" onClick={() => handleSocialLogin('twitter')} disabled={isLoading}>
              <TwitterIcon className="mr-2 h-4 w-4 fill-current" />
              Twitter
          </Button>
      </div>

      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className="underline">
          Sign up
        </Link>
      </div>
    </div>
  );
}
