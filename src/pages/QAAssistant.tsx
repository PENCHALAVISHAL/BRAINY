import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, Loader2, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const QAAssistant = () => {
  const [context, setContext] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const askQuestion = async () => {
    if (!context.trim() || !question.trim()) {
      toast({
        title: "Missing information",
        description: "Please provide both study material and a question",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("answer-question", {
        body: { context, question },
      });

      if (error) throw error;

      setAnswer(data.answer || "");
      toast({
        title: "Answer found!",
        description: "Here's what I found in your material",
      });
    } catch (error: any) {
      console.error("Error answering question:", error);
      toast({
        title: "Failed to answer",
        description: error.message || "Failed to find an answer",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent gradient-primary">
            QA Assistant
          </h1>
          <p className="text-muted-foreground">
            Ask questions about your study material
          </p>
        </div>

        <Card className="shadow-glow border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Study Material & Question
            </CardTitle>
            <CardDescription>
              Provide your notes or textbook content, then ask any question
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Study Material</label>
              <Textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Paste your study material or notes here..."
                className="min-h-[150px] resize-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Your Question</label>
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What would you like to know?"
                onKeyDown={(e) => e.key === "Enter" && askQuestion()}
              />
            </div>
            <Button
              onClick={askQuestion}
              disabled={loading || !context.trim() || !question.trim()}
              className="w-full gradient-primary text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Finding Answer...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Get Answer
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {answer && (
          <Card className="shadow-card border-accent/20">
            <CardHeader>
              <CardTitle className="text-accent">Answer</CardTitle>
              <CardDescription>Based on your study material</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                <p className="text-foreground leading-relaxed">{answer}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default QAAssistant;
