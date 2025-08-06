"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Copy, WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { handleGenerateQuote } from "@/app/actions";
import { Skeleton } from "./ui/skeleton";

const moods = [
  "happy", "sad", "motivated", "hopeful", 
  "thoughtful", "grateful", "nostalgic", "funny"
];

const formSchema = z.object({
  mood: z.string().min(1, "Please select a mood."),
});

type FormValues = z.infer<typeof formSchema>;

export function QuoteGenerator() {
  const [isPending, startTransition] = useTransition();
  const [quote, setQuote] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mood: "motivated",
    },
  });

  const onSubmit = (data: FormValues) => {
    setQuote(null);
    startTransition(async () => {
      const result = await handleGenerateQuote(data.mood);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
        setQuote(null);
      } else {
        setQuote(result.quote);
      }
    });
  };

  const handleCopy = () => {
    if (quote) {
      navigator.clipboard.writeText(quote);
      toast({
        title: "Copied!",
        description: "The quote has been copied to your clipboard.",
      });
    }
  };

  return (
    <Card className="w-full max-w-lg shadow-2xl bg-card/80 backdrop-blur-sm border-primary/10">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-center">Prerana AI</CardTitle>
        <CardDescription className="text-center">
          Your daily dose of Malayalam motivation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="mood"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select a Mood</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isPending}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="How are you feeling today?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {moods.map((mood) => (
                        <SelectItem key={mood} value={mood} className="capitalize">
                          {mood}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              <WandSparkles className="mr-2 h-4 w-4" />
              {isPending ? "Generating..." : "Generate Quote"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex flex-col items-center justify-center min-h-[150px] p-6 text-center">
        {isPending && (
          <div className="w-full space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {quote && !isPending && (
            <div
              className="w-full animate-in fade-in-0 slide-in-from-bottom-5 duration-500"
            >
              <blockquote className="text-2xl font-semibold leading-relaxed tracking-wide">
                {quote}
              </blockquote>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="mt-4"
                aria-label="Copy quote"
              >
                <Copy className="h-5 w-5" />
              </Button>
            </div>
        )}
        {!quote && !isPending && (
            <p className="text-muted-foreground animate-in fade-in-0 duration-300">
              Select a mood and generate your quote.
            </p>
        )}
      </CardFooter>
    </Card>
  );
}
