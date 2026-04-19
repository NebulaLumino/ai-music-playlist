import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { activity, mood, genre, era, customVibe } = await req.json();

    const prompt = `You are an expert music curator and playlist designer. Create a detailed, themed music playlist for the following:

**Activity:** ${activity || "custom"}
**Mood/Energy:** ${mood || "balanced"}
**Preferred Genre:** ${genre || "any genre"}
**Era:** ${era || "any era"}
**Custom Vibe:** ${customVibe || "not specified"}

Provide:
1. **Playlist Name** — Creative, catchy title
2. **Theme Description** — What feeling does this playlist evoke?
3. **Track List (15-20 songs)** — For each track include: Artist, Song Title, why it fits this playlist, and approximate timestamp for where it appears in the flow
4. **Flow Arc** — Describe how energy/mood progresses through the playlist (opener → peak → cooldown)
5. **Bonus Recommendations** — 5 hidden gem tracks or deep cuts
6. **Alternates** — 3 backup tracks for each section in case listener doesn't have access to originals

Format clearly with sections and emoji for visual organization.`;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "API key not configured" }, { status: 500 });

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.85, max_tokens: 3000 }),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${err}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ playlist: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
