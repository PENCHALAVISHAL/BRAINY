import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Loader2, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Summarizer = () => {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [keyPoints, setKeyPoints] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateSummary = async () => {
    if (!text.trim()) {
      toast({
        title: "Missing text",
        description: "Please paste some content to summarize",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("summarize-text", {
        body: { text },
      });

      if (error) throw error;

      setSummary(data.summary || "");
      setKeyPoints(data.keyPoints || []);
      toast({
        title: "Summary created!",
        description: "Your study material has been summarized",
      });
    } catch (error: any) {
      console.error("Error summarizing:", error);
      toast({
        title: "Summarization failed",
        description: error.message || "Failed to create summary",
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
            Smart Summarizer
          </h1>
          <p className="text-muted-foreground">
            Get concise summaries of any study material
          </p>
        </div>

        <Card className="shadow-glow border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Study Material
            </CardTitle>
            <CardDescription>
              Paste your notes, articles, or chapters for a concise summary
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here... I'll extract the key concepts and create a helpful summary"
              className="min-h-[200px] resize-none"
            />
            <Button
              onClick={generateSummary}
              disabled={loading || !text.trim()}
              className="w-full gradient-primary text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Summary...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Summarize
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {summary && (
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-primary">Summary</CardTitle>
              <CardDescription>Here's what you need to know</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="prose prose-sm max-w-none">
                <p className="text-foreground leading-relaxed">{summary}</p>
              </div>

              {keyPoints.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3 text-primary">Key Takeaways</h3>
                  <ul className="space-y-2">
                    {keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 p-3 bg-secondary/50 rounded-lg"
                      >
                        <span className="text-accent font-bold">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Summarizer;
