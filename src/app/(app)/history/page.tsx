
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getUserQuizHistory } from "@/app/actions";
import { type QuizAttempt } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileClock, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type AttemptWithTitle = QuizAttempt & { quizTitle: string };

export default function HistoryPage() {
  const [history, setHistory] = useState<AttemptWithTitle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      setLoading(true);
      const userHistory = await getUserQuizHistory();
      setHistory(userHistory as any);
      setLoading(false);
    }
    fetchHistory();
  }, []);

  const getScoreBadgeVariant = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 75) return "success";
    if (percentage >= 40) return "warning";
    return "destructive";
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Quiz History</CardTitle>
        <CardDescription>Review your past performance.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : history.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quiz Title</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Score</TableHead>
                <TableHead className="text-center">Accuracy</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((attempt) => (
                <TableRow key={attempt.id}>
                  <TableCell className="font-medium">{attempt.quizTitle}</TableCell>
                  <TableCell>
                    {formatDistanceToNow(new Date(attempt.completedAt), {
                      addSuffix: true,
                    })}
                  </TableCell>
                  <TableCell className="text-center font-semibold">
                    {attempt.score}/{attempt.totalQuestions}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getScoreBadgeVariant(attempt.score, attempt.totalQuestions) as any}>
                      {Math.round((attempt.score / attempt.totalQuestions) * 100)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/quiz/${attempt.quizId}/result`}>
                        Review
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center text-muted-foreground py-16">
            <FileClock className="mx-auto h-16 w-16" />
            <h3 className="mt-4 text-lg font-semibold">No History Found</h3>
            <p className="mt-2 text-sm">
              You haven't completed any quizzes yet.
            </p>
            <Button asChild className="mt-4">
              <Link href="/quiz/generate">Take a Quiz</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Add variants to Badge component if they don't exist
declare module "@/components/ui/badge" {
    interface BadgeProps {
        variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning";
    }
}
