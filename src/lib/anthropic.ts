import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function askClaude(system: string, messages: { role: "user" | "assistant"; content: string }[]): Promise<string> {
    const response = await anthropic.messages.create({
        model: "claude-sonnet-4-5",
        max_tokens: 1500,
        system,
        messages,
    });
    const block = response.content[0];
    if (block.type === "text") return block.text;
    return "";
}
