
"use server";

import { generateAIQuiz } from "@/ai/flows/generate-ai-quiz";
import { Question } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { revalidatePath } from "next/cache";

// This is a placeholder for actual database logic (e.g., using Firebase Firestore)
const allQuizzes: Record<string, any> = {};
const allAttempts: Record<string, any> = {};

interface RawQuestion {
  question: string;
  options: string[];
  answer: string;
}

interface RawQuizData {
  title?: string;
  questions: RawQuestion[];
}

function parseQuizJson(jsonString: string): RawQuizData | null {
  try {
    const data = JSON.parse(jsonString);
    
    // Basic validation
    if (!data.questions || !Array.isArray(data.questions)) {
      console.error("Invalid quiz format: 'questions' array is missing.");
      return null;
    }

    // More detailed validation for each question
    for (const q of data.questions) {
      if (
        typeof q.question !== "string" ||
        !Array.isArray(q.options) ||
        q.options.length === 0 ||
        typeof q.answer !== "string"
      ) {
        console.error("Invalid question format within quiz data:", q);
        return null;
      }
    }

    return data;
  } catch (error) {
    console.error("Failed to parse quiz JSON:", error);
    return null;
  }
}

export async function generateQuizAction(prevState: any, formData: FormData) {
  const photoDataUri = formData.get("photoDataUri") as string;
  const currentUser = auth.currentUser;

  if (!currentUser) {
    return { message: "You must be logged in to generate a quiz.", quizId: null };
  }
  
  if (!photoDataUri) {
    return { message: "No image data provided.", quizId: null };
  }

  try {
    const result = await generateAIQuiz({ photoDataUri });
    const rawQuizData = parseQuizJson(result.quiz);

    if (!rawQuizData) {
      return { message: "Failed to generate a valid quiz from the material. The AI might have returned an unexpected format. Please try again with a clearer image.", quizId: null };
    }

    const newQuizId = `quiz_${Date.now()}`;
    const newQuiz = {
      id: newQuizId,
      title: rawQuizData.title || "Generated Quiz",
      questions: rawQuizData.questions.map(q => ({
          questionText: q.question,
          options: q.options,
          correctAnswer: q.answer
      })),
      createdBy: currentUser.uid,
      createdAt: new Date(),
    };
    
    // Placeholder for saving to DB
    allQuizzes[newQuizId] = newQuiz;

    revalidatePath("/dashboard");
    revalidatePath("/history");

    return { message: "Quiz generated successfully!", quizId: newQuizId };
  } catch (error) {
    console.error("Error generating quiz:", error);
    return { message: "An unexpected error occurred while generating the quiz. Please try again later.", quizId: null };
  }
}

// Placeholder functions for interacting with the mock database
export async function getQuizForUser(quizId: string) {
  // In a real app, you'd check user permissions here
  return allQuizzes[quizId] || null;
}

export async function saveQuizAttempt(attemptData: {
  quizId: string;
  answers: Record<number, string>;
  score: number;
  totalQuestions: number;
}) {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("User not authenticated");
  }

  const attemptId = `attempt_${Date.now()}`;
  const newAttempt = {
    id: attemptId,
    userId: currentUser.uid,
    quizId: attemptData.quizId,
    answers: attemptData.answers,
    score: attemptData.score,
    totalQuestions: attemptData.totalQuestions,
    completedAt: new Date(),
  };

  // Save to mock DB
  if (!allAttempts[currentUser.uid]) {
    allAttempts[currentUser.uid] = [];
  }
  allAttempts[currentUser.uid].push(newAttempt);

  return newAttempt;
}

export async function getQuizAttempt(quizId: string) {
    const currentUser = auth.currentUser;
    if (!currentUser) {
        return null;
    }
    const userAttempts = allAttempts[currentUser.uid] || [];
    // Find the most recent attempt for this quiz
    return [...userAttempts].reverse().find(a => a.quizId === quizId) || null;
}

export async function getUserQuizHistory() {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    return [];
  }
  const userAttempts = allAttempts[currentUser.uid] || [];
  return userAttempts.map((attempt: any) => ({
    ...attempt,
    quizTitle: allQuizzes[attempt.quizId]?.title || 'Unknown Quiz'
  })).sort((a: any, b: any) => b.completedAt - a.completedAt);
}
