import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Loader2, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const QuestionGenerator = () => {
  const [text, setText] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateQuestions = async () => {
    if (!text.trim()) {
      toast({
        title: "Missing text",
        description: "Please paste some study material first",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-questions", {
        body: { text },
      });

      if (error) throw error;

      setQuestions(data.questions || []);
      toast({
        title: "Questions generated!",
        description: `Created ${data.questions?.length || 0} practice questions`,
      });
    } catch (error: any) {
      console.error("Error generating questions:", error);
      toast({
        title: "Generation failed",
        description: error.message || "Failed to generate questions",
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
            Question Generator
          </h1>
          <p className="text-muted-foreground">
            Turn your study material into practice questions
          </p>
        </div>

        <Card className="shadow-glow border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Your Study Material
            </CardTitle>
            <CardDescription>
              Paste any text, notes, or chapters - I'll create questions to test your knowledge
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your study material here... (e.g., textbook chapter, lecture notes, article)"
              className="min-h-[200px] resize-none"
            />
            <Button
              onClick={generateQuestions}
              disabled={loading || !text.trim()}
              className="w-full gradient-primary text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Questions...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Practice Questions
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {questions.length > 0 && (
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-primary">Practice Questions</CardTitle>
              <CardDescription>Test yourself with these questions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <div
                    key={index}
                    className="p-4 bg-secondary/50 rounded-lg border border-primary/10"
                  >
                    <p className="font-medium">
                      {index + 1}. {question}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default QuestionGenerator;
