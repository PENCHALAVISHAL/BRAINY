import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Loader2, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface PlanDay {
  day: string;
  tasks: string[];
  focus: string;
}

const StudyPlan = () => {
  const [subject, setSubject] = useState("");
  const [goals, setGoals] = useState("");
  const [daysAvailable, setDaysAvailable] = useState("");
  const [plan, setPlan] = useState<PlanDay[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generatePlan = async () => {
    if (!subject.trim() || !goals.trim() || !daysAvailable) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-study-plan", {
        body: { subject, goals, daysAvailable: parseInt(daysAvailable) },
      });

      if (error) throw error;

      setPlan(data.plan || []);
      toast({
        title: "Study plan created!",
        description: `Your ${daysAvailable}-day plan is ready`,
      });
    } catch (error: any) {
      console.error("Error generating plan:", error);
      toast({
        title: "Plan generation failed",
        description: error.message || "Failed to create study plan",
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
            Study Plan Generator
          </h1>
          <p className="text-muted-foreground">
            Get a personalized study schedule tailored to your goals
          </p>
        </div>

        <Card className="shadow-glow border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Study Goals
            </CardTitle>
            <CardDescription>
              Tell me about your subject and what you want to achieve
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Subject/Topic</label>
              <Input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Biology, Calculus, World History"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Learning Goals</label>
              <Textarea
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="What do you want to learn or prepare for? (e.g., final exam, understanding chapters 1-5)"
                className="min-h-[100px] resize-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Days Available</label>
              <Input
                type="number"
                value={daysAvailable}
                onChange={(e) => setDaysAvailable(e.target.value)}
                placeholder="How many days until your exam/deadline?"
                min="1"
                max="60"
              />
            </div>
            <Button
              onClick={generatePlan}
              disabled={loading || !subject.trim() || !goals.trim() || !daysAvailable}
              className="w-full gradient-primary text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Your Plan...
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 mr-2" />
                  Generate Study Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {plan.length > 0 && (
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-primary">Your Personalized Study Plan</CardTitle>
              <CardDescription>Follow this schedule to reach your goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {plan.map((day, index) => (
                  <div
                    key={index}
                    className="p-4 bg-secondary/50 rounded-lg border border-primary/10"
                  >
                    <h3 className="font-semibold text-lg text-primary mb-2">{day.day}</h3>
                    <p className="text-sm text-accent font-medium mb-2">Focus: {day.focus}</p>
                    <ul className="space-y-1 ml-4">
                      {day.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="text-sm flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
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

export default StudyPlan;
