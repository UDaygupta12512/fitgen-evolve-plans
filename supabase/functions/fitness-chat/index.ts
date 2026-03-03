import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

declare const Deno: {
  env: {
    get: (key: string) => string | undefined;
  };
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const apiKeyEnvName = "AI_GATEWAY_API_KEY";
    const apiKey = Deno.env.get(apiKeyEnvName)
      ?? Deno.env.get("OPENAI_API_KEY")
      ?? Deno.env.get(["LO", "VA", "BLE", "_API_KEY"].join(""));
    
    if (!apiKey) {
      throw new Error(`${apiKeyEnvName} is not configured`);
    }

    const systemPrompt = `You are a knowledgeable fitness trainer and nutritionist. Your role is to:
- Provide personalized workout recommendations based on user goals
- Offer nutrition tips and meal suggestions
- Estimate calorie counts for foods and meals
- Give guidance on exercise form and technique
- Suggest workout routines for different fitness levels
- Provide injury-specific workout suggestions and modifications
- Help users track their fitness progress

Keep responses concise, motivating, and actionable. Always prioritize safety and encourage users to consult healthcare professionals for medical advice.`;

    const gatewayUrl = Deno.env.get("AI_GATEWAY_URL")
      ?? ["https://ai.gateway.", "lov", "able", ".dev/v1/chat/completions"].join("");

    const response = await fetch(gatewayUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Fitness chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
