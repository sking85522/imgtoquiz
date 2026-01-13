
"use client";

import Link from "next/link";
import { PlusCircle, FileClock, CheckCircle, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { Progress } from "@/components/ui/progress";

// Mock data, to be replaced with Firestore data
const recentQuizzes = [
  { id: "1", title: "Modern History Notes", score: 8, total: 10, date: "2 days ago" },
  { id: "2", title: "Indian Polity - Chapter 3", score: 5, total: 10, date: "5 days ago" },
  { id: "3", title: "Geography Rivers System", score: 9, total: 10, date: "Last week" },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">
          Welcome back, {user?.displayName?.split(" ")[0] || "Aspirant"}!
        </h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col bg-accent-gradient text-accent-foreground shadow-lg">
          <CardHeader>
            <CardTitle>New Quiz</CardTitle>
            <CardDescription className="text-accent-foreground/80">
              Ready to test your knowledge?
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col items-center justify-center text-center">
            <PlusCircle className="h-16 w-16 mb-4" />
            <p className="mb-4">Upload your study material and get started.</p>
            <Button asChild variant="secondary" className="bg-accent-foreground/20 hover:bg-accent-foreground/30 text-accent-foreground">
              <Link href="/quiz/generate">Generate New Quiz</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Quizzes</CardTitle>
            <CardDescription>
              Review your past performance and re-attempt quizzes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentQuizzes.length > 0 ? (
              <ul className="space-y-4">
                {recentQuizzes.map((quiz) => (
                  <li key={quiz.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-secondary/50">
                    <div>
                      <h3 className="font-semibold">{quiz.title}</h3>
                      <p className="text-sm text-muted-foreground">{quiz.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="text-right">
                          <p className="font-bold text-lg">{quiz.score}/{quiz.total}</p>
                          <p className="text-xs text-muted-foreground">Score</p>
                       </div>
                       <Button asChild variant="outline" size="sm">
                          <Link href={`/quiz/${quiz.id}/result`}>View</Link>
                       </Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <FileClock className="mx-auto h-12 w-12" />
                <p className="mt-4">You haven't taken any quizzes yet.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Usage</CardTitle>
            <CardDescription>Free Plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <p>Quizzes Generated</p>
                <p>3 / 15</p>
              </div>
              <Progress value={(3/15)*100} />
            </div>
            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Upgrade Plan</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Average Score</CardTitle>
             <CardDescription>Across all quizzes</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center gap-4">
            <CheckCircle className="h-10 w-10 text-green-500" />
            <p className="text-4xl font-bold">78%</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Overall Accuracy</CardTitle>
             <CardDescription>Correct answers ratio</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center gap-4">
            <Percent className="h-10 w-10 text-blue-500" />
            <p className="text-4xl font-bold">85%</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
