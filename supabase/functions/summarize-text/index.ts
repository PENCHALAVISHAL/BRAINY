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
    // const response = await fetch("<YOUR_AI_SERVICE_ENDPOINT>", ...);

    // const data = await response.json();
    // const generatedText = data.choices[0].message.content;
    const generatedText = "SUMMARY: This is a summary.\nKEY POINTS:\n- Point 1\n- Point 2";

    // Parse summary and key points
    const parts = generatedText.split("KEY POINTS:");
    const summary = parts[0].replace("SUMMARY:", "").trim();
    const keyPointsText = parts[1] || "";
    const keyPoints = keyPointsText
      .split("\n")
      .filter((line) => line.trim().startsWith("-") || line.trim().startsWith("•"))
      .map((line) => line.replace(/^[-•]\s*/, "").trim());

    return new Response(JSON.stringify({ summary, keyPoints }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in summarize-text:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to summarize text" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
