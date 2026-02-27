import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || "dummy",
});

export async function askClaude(system: string, messages: { role: "user" | "assistant"; content: string }[]): Promise<string> {

    // 1. Try Gemini first (Generous free tier)
    if (process.env.GEMINI_API_KEY) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

        const geminiMessages = messages.map(m => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }]
        }));

        const body = {
            systemInstruction: {
                parts: [{ text: system }]
            },
            contents: geminiMessages,
        };

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });
            const data = await res.json();
            if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
                return data.candidates[0].content.parts[0].text;
            }
        } catch (e) {
            console.error("Gemini API Error:", e);
        }
    }

    // 2. Try OpenAI
    if (process.env.OPENAI_API_KEY) {
        const url = "https://api.openai.com/v1/chat/completions";

        const openAiMessages = [
            { role: "system", content: system },
            ...messages
        ];

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: openAiMessages,
                    max_tokens: 1500
                })
            });
            const data = await res.json();
            if (data.choices && data.choices[0]?.message?.content) {
                return data.choices[0].message.content;
            }
        } catch (e) {
            console.error("OpenAI API Error:", e);
        }
    }

    // 3. Try GitHub Models (Free with standard GitHub account)
    if (process.env.GITHUB_TOKEN) {
        const url = "https://models.inference.ai.azure.com/chat/completions";

        const githubMessages = [
            { role: "system", content: system },
            ...messages
        ];

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: githubMessages,
                    max_tokens: 1500
                })
            });
            const data = await res.json();
            if (data.choices && data.choices[0]?.message?.content) {
                return data.choices[0].message.content;
            }
        } catch (e) {
            console.error("GitHub Models API Error:", e);
        }
    }

    // 4. Try Anthropic (Original)
    if (process.env.ANTHROPIC_API_KEY) {
        try {
            const response = await anthropic.messages.create({
                model: "claude-3-5-sonnet-20241022",
                max_tokens: 1500,
                system,
                messages,
            });
            const block = response.content[0];
            if (block.type === "text") return block.text;
        } catch (e) {
            console.error("Anthropic API Error:", e);
        }
    }

    throw new Error("No valid AI models responded. Please check your API keys in .env.");
}
