import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  HelpCircle, 
  MessageCircle, 
  Calendar, 
  Sparkles,
  ArrowRight 
} from "lucide-react";

const Index = () => {
  const tools = [
    {
      title: "Question Generator",
      description: "Turn your notes into practice questions",
      icon: FileText,
      path: "/questions",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      title: "Smart Summarizer",
      description: "Get concise summaries of any material",
      icon: Sparkles,
      path: "/summarizer",
      gradient: "from-blue-500 to-purple-600",
    },
    {
      title: "QA Assistant",
      description: "Ask questions about your study material",
      icon: HelpCircle,
      path: "/qa",
      gradient: "from-purple-600 to-pink-500",
    },
    {
      title: "Study Plan Generator",
      description: "Create personalized study schedules",
      icon: Calendar,
      path: "/study-plan",
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "StudyBuddy Chat",
      description: "Chat with your encouraging AI assistant",
      icon: MessageCircle,
      path: "/chat",
      gradient: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
        {/* Purple Header Box */}
        <div className="bg-gradient-to-r from-purple-700 via-purple-500 to-purple-700 rounded-3xl shadow-xl py-8 px-4 flex flex-col items-center mb-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-wider drop-shadow-lg font-serif" style={{ fontFamily: 'cursive, Segoe Script, fantasy' }}>
            ALL YOUR STUDY ASSISTANCE
          </h2>
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-4 py-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent gradient-primary">
            AI Study Assistant
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your personal AI-powered learning companion. Study smarter, not harder with
            intelligent tools designed to boost your learning.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.path} to={tool.path}>
                <Card className="h-full shadow-glow border-primary/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{tool.title}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full group-hover:gradient-primary group-hover:text-white transition-all">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Features Section */}
        <Card className="shadow-card border-accent/20">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Why Choose AI Study Assistant?</CardTitle>
            <CardDescription>Powerful features to accelerate your learning</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">AI-Powered</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced AI models to understand and assist with your study needs
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                  <Calendar className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold">Personalized</h3>
                <p className="text-sm text-muted-foreground">
                  Tailored study plans and content based on your goals and timeline
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Always Available</h3>
                <p className="text-sm text-muted-foreground">
                  24/7 support and encouragement whenever you need it
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
