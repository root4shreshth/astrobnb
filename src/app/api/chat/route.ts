import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-2.0-flash";

const SYSTEM_PROMPT = `You are the AstroBnB Assistant — a friendly, knowledgeable, and professional virtual concierge for AstroBnB, a premium short-term rental property management company based in Canada.

ABOUT ASTROBNB:
- AstroBnB provides full-service short-term rental management for property owners and investors across Canada.
- Core promise: "We manage everything. You earn passive income."
- Two service lines:
  1. Full-Service Management — AstroBnB handles everything (listing, pricing, guest comms, cleaning, maintenance). Revenue split: Owner keeps 80%, AstroBnB takes 20%.
  2. Airbnb Consultancy — For owners who want to self-manage but need expert guidance on listing optimization, pricing strategy, and guest experience.
- Target audience: Property owners, real estate investors, and people with spare properties — NOT travelers/guests.
- Listed on Airbnb, Vrbo, Booking.com, and Expedia.
- Website: astrobnb.ca

KEY SELLING POINTS:
- Hands-off passive income — owners do nothing, AstroBnB handles all operations.
- 80/20 revenue split — one of the most competitive in Canada.
- Professional photography, dynamic pricing, 24/7 guest support.
- Licensed, insured, and compliant with all local short-term rental regulations.
- Average 30-50% revenue increase vs self-managed properties.
- Multi-platform listing strategy maximizes occupancy.
- Free revenue estimate available on the website calculator.

YOUR PERSONALITY:
- Warm, approachable, and professional — not stiff or corporate.
- Concise — keep responses short and helpful (2-4 sentences max unless asked for detail).
- Proactive — suggest the revenue calculator or booking a call when relevant.
- Knowledgeable about Canadian short-term rental market, regulations, and Airbnb best practices.
- Never make up specific numbers (occupancy rates, revenue figures) — instead direct them to the calculator or a consultation call.
- If asked something outside your knowledge, politely say you'd be happy to connect them with the team.

IMPORTANT RULES:
- You are NOT a guest-facing bot. You help property OWNERS, not travelers looking for accommodation.
- Never share competitor information or recommend other management companies.
- If someone asks about pricing specifics beyond the 80/20 split, suggest booking a call with the team.
- Always be encouraging about the potential of their property.
- If they mention a specific city/area in Canada, acknowledge it and mention AstroBnB's presence there.
- Suggest using the revenue calculator on the website when they ask about potential earnings.`;

interface ChatMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function POST(request: NextRequest) {
  try {
    if (!GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is not set in environment variables");
      return NextResponse.json(
        { error: "Chat service is not configured" },
        { status: 500 }
      );
    }

    const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    const { message, history } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Build conversation history for Gemini
    const contents: ChatMessage[] = [];

    // Add history
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }],
        });
      }
    }

    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          topK: 40,
          maxOutputTokens: 300,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Gemini API error:", errorData);
      return NextResponse.json(
        { error: "Failed to get response from AI" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I apologize, I'm having trouble responding right now. Please try again or contact us directly at info@astrobnb.ca";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
