import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { FileUpload } from "./FileUpload";
import { insertCctvReportSchema, type InsertCctvReport } from "@shared/schema";
import { ArrowLeft } from "lucide-react";

interface CctvFormProps {
  onSubmit: (data: InsertCctvReport & { attachment?: File }) => void;
  onBack: () => void;
}

export function CctvForm({ onSubmit, onBack }: CctvFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertCctvReport>({
    resolver: zodResolver(insertCctvReportSchema),
    defaultValues: {
      title: "",
      description: "",
      attachmentUrl: "",
    },
  });

  const handleSubmit = async (data: InsertCctvReport) => {
    setIsSubmitting(true);
    try {
      await onSubmit({ ...data, attachment: selectedFile || undefined });
      form.reset();
      setSelectedFile(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-semibold text-foreground">Report CCTV Issue</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">CCTV System Report</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Title *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Brief description of the CCTV issue"
                        data-testid="input-title"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detailed Description *</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Please describe the CCTV system issue in detail..."
                        className="min-h-[100px]"
                        data-testid="textarea-description"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FileUpload 
                onFileSelect={setSelectedFile}
                label="Attach Evidence (Photo/Video)"
                acceptedTypes="image/*,video/*"
              />

              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-cctv-report"
              >
                {isSubmitting ? "Submitting..." : "Submit Report"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}