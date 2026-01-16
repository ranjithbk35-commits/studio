import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <>
      <div className="grid gap-2 text-center">
        <h1 className="text-3xl font-bold font-headline">Welcome Back</h1>
        <p className="text-balance text-muted-foreground">
          Sign in to continue to FoodConnect
        </p>
      </div>
      <LoginForm />
    </>
  );
}
