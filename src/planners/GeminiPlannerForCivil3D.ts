import { askGemini } from "../llm/gemini";
import { toolRegistry } from "../tools/registry";
import { cleanJson } from "../utils/clearJson";

export async function plan(message: string, context: any) {
  const prompt = `
You are a Civil3D AI assistant.

Your task:
Convert user requests into
structured Civil3D tool calls.

Available tools:
${JSON.stringify(toolRegistry, null, 2)}

RULES:
- Return ONLY valid JSON
- Never explain
- Never use markdown
- Never use code blocks
- Use exact tool names
- If request needs multiple tool calls, return them in order using steps

FORMAT:
{
  "tool": "tool_name",
  "args": {}
}

OR (multi-step):
{
  "steps": [
    { "tool": "tool_name", "args": {} },
    { "tool": "tool_name", "args": {} }
  ]
}

USER:
${message}

CONTEXT:
${JSON.stringify(context)}
`;

  const raw = await askGemini(prompt);

  const cleaned = cleanJson(raw);

  return JSON.parse(cleaned);
}
