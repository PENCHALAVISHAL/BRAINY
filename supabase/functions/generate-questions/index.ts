import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text } = await req.json();
    const AI_API_KEY = Deno.env.get("AI_API_KEY");

    if (!AI_API_KEY) {
      throw new Error("AI_API_KEY is not configured");
    }

    // TODO: Update with your preferred AI service endpoint and API logic.
    // Example placeholder endpoint:
    // const response = await fetch("<YOUR_AI_SERVICE_ENDPOINT>", {
    //   method: "POST",
    //   headers: {
    //     Authorization: `Bearer ${AI_API_KEY}`,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     model: "your-model",
    //     messages: [
    //       { role: "system", content: "You are an expert educator ..." },
    //       { role: "user", content: `Generate practice questions from this study material:\n\n${text}` },
    //     ],
    //   }),
    // });

    // const data = await response.json();
    // const generatedText = data.choices[0].message.content;
    const generatedText = "1. Example question 1?\n2. Example question 2?";

    // Parse questions (split by numbered lines)
    const questions = generatedText
      .split(/\d+\.\s+/)
      .filter((q) => q.trim())
      .map((q) => q.trim());

    return new Response(JSON.stringify({ questions }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate-questions:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to generate questions" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
