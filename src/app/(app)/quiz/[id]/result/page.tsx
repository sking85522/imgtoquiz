
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getQuizForUser, getQuizAttempt } from "@/app/actions";
import { type Quiz, type QuizAttempt } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle2,
  XCircle,
  BarChart3,
  Repeat,
  Home,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function ResultPage() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const router = useRouter();
  const quizId = params.id as string;

  useEffect(() => {
    async function fetchResults() {
      if (!quizId) return;
      try {
        setLoading(true);
        const [quizData, attemptData] = await Promise.all([
          getQuizForUser(quizId),
          getQuizAttempt(quizId),
        ]);
        setQuiz(quizData);
        setAttempt(attemptData);
      } catch (error) {
        console.error("Failed to fetch results", error);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, [quizId]);

  if (loading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4">Loading Results...</p>
      </div>
    );
  }

  if (!quiz || !attempt) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-semibold">Result not found</h2>
        <p>We couldn't find the results for this quiz attempt.</p>
        <Button onClick={() => router.push("/dashboard")} className="mt-4">
          Go to Dashboard
        </Button>
      </div>
    );
  }

  const accuracy = Math.round((attempt.score / attempt.totalQuestions) * 100);
  const chartData = [
      { name: "Correct", value: attempt.score },
      { name: "Incorrect", value: attempt.totalQuestions - attempt.score },
  ];
  const COLORS = ["#10B981", "#EF4444"];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Quiz Result: {quiz.title}</CardTitle>
          <CardDescription>
            Here's how you performed.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <Card className="flex flex-col items-center justify-center p-6 bg-secondary">
             <div className="h-40 w-40">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={70}
                        innerRadius={50}
                        fill="#8884d8"
                        dataKey="value"
                        stroke="none"
                    >
                        {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                     <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
             </div>
             <p className="text-4xl font-bold mt-[-2.5rem]">{accuracy}%</p>
             <p className="text-muted-foreground">Accuracy</p>
          </Card>
           <Card className="flex flex-col items-center justify-center p-6 bg-secondary">
             <BarChart3 className="h-12 w-12 text-primary mb-2" />
             <p className="text-4xl font-bold">{attempt.score} / {attempt.totalQuestions}</p>
             <p className="text-muted-foreground">Score</p>
          </Card>
           <Card className="flex flex-col items-center justify-center p-6 bg-secondary">
             <div className="space-y-4 text-center">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    <p className="text-2xl font-bold">{attempt.score} <span className="text-sm font-normal">Correct</span></p>
                </div>
                <div className="flex items-center gap-2">
                    <XCircle className="h-8 w-8 text-red-500" />
                    <p className="text-2xl font-bold">{attempt.totalQuestions - attempt.score} <span className="text-sm font-normal">Incorrect</span></p>
                </div>
             </div>
          </Card>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row gap-2">
            <Button asChild className="w-full sm:w-auto">
                <Link href="/quiz/generate"><Repeat className="mr-2 h-4 w-4" /> Take Another Quiz</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/dashboard"><Home className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
            </Button>
        </CardFooter>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Review Answers</CardTitle>
          <CardDescription>Check your answers below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {quiz.questions.map((question, index) => {
            const userAnswer = attempt.answers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={index} className="p-4 border rounded-lg">
                <p className="font-semibold mb-2">{index + 1}. {question.questionText}</p>
                <div className="space-y-2">
                  {question.options.map((option, optIndex) => {
                    const isUserChoice = userAnswer === option;
                    const isTheCorrectAnswer = question.correctAnswer === option;
                    
                    return (
                       <div key={optIndex} className={cn(
                           "flex items-center gap-3 p-2 rounded-md text-sm",
                           isTheCorrectAnswer && "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
                           isUserChoice && !isCorrect && "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300",
                       )}>
                         {isUserChoice && !isCorrect && <XCircle className="h-4 w-4 flex-shrink-0" />}
                         {isTheCorrectAnswer && <CheckCircle2 className="h-4 w-4 flex-shrink-0" />}
                         {!isUserChoice && !isTheCorrectAnswer && <div className="w-4 h-4 flex-shrink-0" />}
                         <span>{option}</span>
                       </div>
                    )
                  })}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
