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
    const { subject, goals, daysAvailable } = await req.json();
    const AI_API_KEY = Deno.env.get("AI_API_KEY");

    if (!AI_API_KEY) {
      throw new Error("AI_API_KEY is not configured");
    }

    // TODO: Update with your preferred AI service endpoint and API logic.
    // Example placeholder endpoint:
    // const response = await fetch("<YOUR_AI_SERVICE_ENDPOINT>", ...);

    // const data = await response.json();
    // const generatedText = data.choices[0].message.content;
    // Generate a simple plan as example
    let plan = Array.from({ length: daysAvailable }, (_, i) => ({
      day: `Day ${i + 1}`,
      focus: `Study session ${i + 1}`,
      tasks: ["Review materials", "Practice problems", "Take notes"],
    }));

    return new Response(JSON.stringify({ plan }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in generate-study-plan:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to generate study plan" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
