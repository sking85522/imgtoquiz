
"use client";

import { useState, useRef } from "react";
import { useFormState } from "react-dom";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UploadCloud, FileImage, Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { generateQuizAction } from "@/app/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = {
  message: "",
  quizId: null,
};

export default function GenerateQuizPage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [photoData, setPhotoData] = useState<string | null>(null);
  const [formState, formAction] = useFormState(generateQuizAction, initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        setPhotoData(result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!photoData) {
      toast({
        variant: "destructive",
        title: "No Image Selected",
        description: "Please upload an image to generate a quiz.",
      });
      return;
    }
    
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const result = await generateQuizAction(initialState, formData);
    setIsSubmitting(false);

    if (result.quizId) {
      toast({
        title: "Success!",
        description: result.message,
      });
      router.push(`/quiz/${result.quizId}`);
    } else {
      toast({
        variant: "destructive",
        title: "Quiz Generation Failed",
        description: result.message || "An unknown error occurred.",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Card className="w-full max-w-2xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Generate a New Quiz
            </CardTitle>
            <CardDescription>
              Upload a clear image of your study material.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input
              type="file"
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
              name="image-upload"
            />
            <input type="hidden" name="photoDataUri" value={photoData || ""} />
            
            <div
              className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? (
                <div className="relative w-full h-64">
                  <Image
                    src={previewUrl}
                    alt="Uploaded material preview"
                    layout="fill"
                    objectFit="contain"
                    className="rounded-md"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2 text-muted-foreground">
                  <UploadCloud className="h-12 w-12" />
                  <p className="font-semibold">Click to upload or drag & drop</p>
                  <p className="text-sm">Supports PNG, JPG</p>
                </div>
              )}
            </div>
            {previewUrl && (
               <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                 <FileImage className="mr-2 h-4 w-4" /> Change Image
               </Button>
            )}

            {formState?.message && !formState.quizId && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{formState.message}</AlertDescription>
              </Alert>
            )}

          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={!previewUrl || isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Quiz
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
