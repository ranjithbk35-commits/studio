import Link from "next/link";
import {
  Bell,
  Home,
  LineChart,
  Package,
  PlusCircle,
  Users,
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
import { UserNav } from "@/components/user-nav";
import { mockUsers } from "@/lib/data";
import Logo from "@/components/logo";
import { HelpDialog } from "@/components/help-dialog";

// This is a mock authentication check.
// In a real app, this would involve checking a session cookie or token.
const isAuthenticated = true; 

// In a real app, you would get the user from the session.
const currentUser = mockUsers.find(u => u.role === 'donor');

export default function DonorLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // This is a mock redirect. In a real app, you would use next/navigation's redirect function
  // if the user is not authenticated. For this example, we will just show the layout.
  // if (!isAuthenticated) {
  //   redirect('/auth/login?returnTo=/donor/dashboard');
  // }
  if (!currentUser) return <div>User not found</div>;


  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Logo />
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                href="/donor/dashboard"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Home className="h-4 w-4" />
                My Donations
              </Link>
              <Link
                href="/donor/analytics"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <LineChart className="h-4 w-4" />
                Analytics
              </Link>
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>Need Help?</CardTitle>
                <CardDescription>
                  Contact our support team if you have any questions.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <HelpDialog>
                  <Button size="sm" className="w-full">
                    Contact Support
                  </Button>
                </HelpDialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            {/* Can be used for a global search */}
          </div>
          <UserNav user={currentUser} />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
