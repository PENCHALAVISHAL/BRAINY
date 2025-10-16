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
    const { context, question } = await req.json();
    // TODO: Update with your preferred AI service endpoint and API logic.
    // Example placeholder endpoint:
    // const response = await fetch("<YOUR_AI_SERVICE_ENDPOINT>", {
    //   method: "POST",
    //   headers: {
    //     Authorization: `Bearer <YOUR_AI_KEY>` ,
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     model: "your-model",
    //     messages: [
    //       { role: "system", content: "You are a helpful study assistant. Answer the student's question based ONLY on the provided study material. If the answer isn't in the material, let them know politely. Keep answers clear, concise, and educational." },
    //       { role: "user", content: `Study Material:\n${context}\n\nQuestion: ${question}` },
    //     ],
    //   }),
    // });

    // const data = await response.json();
    // const answer = data.choices[0].message.content;
    const answer = "Sample answer.";

    return new Response(JSON.stringify({ answer }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in answer-question:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Failed to answer question" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
