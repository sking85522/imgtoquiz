
"use client";

import Link from "next/link";
import { ArrowRight, LogIn } from "lucide-react";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthButton() {
  const { user, loading } = useAuth();

  if (loading) {
    return <Skeleton className="h-10 w-28" />;
  }

  return user ? (
    <Button asChild>
      <Link href="/dashboard">
        Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </Button>
  ) : (
    <Button asChild variant="ghost">
      <Link href="/login">
        Login <LogIn className="ml-2 h-4 w-4" />
      </Link>
    </Button>
  );
}
