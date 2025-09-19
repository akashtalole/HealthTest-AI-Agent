import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { navItems } from "@/components/nav-items";

export default function Dashboard() {
  const featureItems = navItems.filter(item => item.href !== '/dashboard');

  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tighter">
          Welcome to HealthTest AI
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          An intelligent, regulatory-aware test generation platform. Select a tool below to begin creating comprehensive, compliant test suites for your healthcare software.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featureItems.map((item) => (
          <Link href={item.href} key={item.href} className="group">
            <Card className="h-full transition-all group-hover:shadow-md group-hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium font-headline">
                  {item.label}
                </CardTitle>
                <item.icon className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{item.description}</CardDescription>
                <div className="text-sm font-medium text-primary flex items-center gap-1">
                  Go to {item.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
