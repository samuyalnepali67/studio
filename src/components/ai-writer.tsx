"use client";

import { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Loader2, Clipboard } from 'lucide-react';
import { aiWritingTool, type AIWritingToolInput } from '@/ai/flows/ai-writing-tool';
import { Separator } from './ui/separator';

const formSchema = z.object({
  keywords: z.string().min(3, { message: "Please enter at least one keyword." }),
  contentType: z.enum(['introduction', 'description', 'summary']),
  tone: z.string().optional(),
  length: z.enum(['short', 'medium', 'long']).optional(),
});

export function AiWriter() {
  const { toast } = useToast();
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: "",
      contentType: "introduction",
      tone: "professional",
      length: "medium",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedContent('');
    try {
      const result = await aiWritingTool(values as AIWritingToolInput);
      setGeneratedContent(result.content);
    } catch (error) {
      console.error("AI writing tool error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate content. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast({
      title: "Copied to clipboard!",
    });
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      form.reset();
      setGeneratedContent('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className='transition-all hover:bg-accent hover:text-accent-foreground'>
          <Sparkles className="mr-2 h-4 w-4" />
          AI Writing Assistant
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>AI-Powered Writing Tool</DialogTitle>
          <DialogDescription>
            Generate customized introductions, descriptions, and summaries based on your keywords.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Keywords</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., react, typescript, fintech, agile" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <FormField
                control={form.control}
                name="contentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="introduction">Introduction</SelectItem>
                        <SelectItem value="description">Description</SelectItem>
                        <SelectItem value="summary">Summary</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tone</FormLabel>
                    <FormControl><Input placeholder="e.g., Professional" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="length"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Length</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value || "medium"}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select length" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="short">Short</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="long">Long</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                <><Sparkles className="mr-2 h-4 w-4" /> Generate Content</>
              )}
            </Button>
          </form>
        </Form>
        {(isLoading || generatedContent) && (
            <div className="mt-6 space-y-4">
                <Separator />
                <h3 className="text-lg font-semibold">Generated Content</h3>
                {isLoading && !generatedContent && (
                    <div className="space-y-2 p-4 border rounded-md bg-muted/50">
                        <div className="w-full h-4 bg-muted-foreground/10 rounded animate-pulse"></div>
                        <div className="w-5/6 h-4 bg-muted-foreground/10 rounded animate-pulse"></div>
                        <div className="w-3/4 h-4 bg-muted-foreground/10 rounded animate-pulse"></div>
                    </div>
                )}
                {generatedContent && (
                    <div className="relative border p-4 rounded-md bg-secondary/50">
                        <p className="text-sm text-foreground/90 whitespace-pre-wrap">{generatedContent}</p>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleCopy}>
                            <Clipboard className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
