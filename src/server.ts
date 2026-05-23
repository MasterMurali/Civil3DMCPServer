import express from "express";
import cors from "cors";
import { randomUUID } from "crypto";

import { plan } from "./planners/GeminiPlannerForCivil3D";
import { validateToolCall } from "./planners/Validator";
import { askGemini } from "./llm/gemini";

type ToolCall = {
  tool: string;
  args: any;
};

type ToolExecutionResult = {
  tool: string;
  args: any;
  result: any;
};

type OrchestrationRun = {
  id: string;
  message: string;
  context: any;
  steps: ToolCall[];
  currentStep: number;
  results: ToolExecutionResult[];
};

type OrchestrationResponse = {
  success: boolean;
  message: string;
  command?: ToolCall;
  steps?: ToolCall[];
  isOrchestration: boolean;
  runId: string;
  nextStep?: ToolCall;
  totalSteps: number;
  compiledAnswer?: string;
};

const runs = new Map<string, OrchestrationRun>();

async function synthesizeAnswer(
  userMessage: string,
  toolResults: ToolExecutionResult[],
): Promise<string> {
  const resultsJson = JSON.stringify(toolResults, null, 2);

  const prompt = `
You are a Civil3D AI assistant that synthesizes tool execution results into a clear, natural language answer.

Original user request:
"${userMessage}"

Tool execution results:
${resultsJson}

Based on the tool results above, provide a concise, clear answer to the user's original request. Focus on the data that directly answers what they asked. If multiple tools were executed, synthesize their outputs into a coherent response.

Respond with ONLY the answer text, no markdown, no explanations.
`;

  const answer = await askGemini(prompt);
  return answer.trim();
}

function normalizeSteps(cmd: any): ToolCall[] {
  if (Array.isArray(cmd?.steps)) {
    return cmd.steps;
  }
  return [cmd];
}

const app = express();

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "my-mcp-server",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.get("/", (req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>MCP Gemini Server</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #0f172a;
      --panel: #111827;
      --card: #1f2937;
      --text: #e5e7eb;
      --muted: #9ca3af;
      --accent: #38bdf8;
      --accent-2: #22c55e;
      --border: #334155;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: Arial, Helvetica, sans-serif;
      background: radial-gradient(circle at top, #1e293b, var(--bg) 60%);
      color: var(--text);
      display: grid;
      place-items: center;
      padding: 24px;
    }
    .shell {
      width: min(900px, 100%);
      background: rgba(17, 24, 39, 0.9);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 24px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(12px);
    }
    h1 {
      margin: 0 0 8px;
      font-size: clamp(28px, 4vw, 44px);
    }
    p {
      margin: 0 0 20px;
      color: var(--muted);
    }
    form {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }
    input, button, pre {
      border-radius: 14px;
      border: 1px solid var(--border);
    }
    input {
      flex: 1 1 420px;
      min-height: 52px;
      padding: 0 16px;
      background: var(--panel);
      color: var(--text);
      font-size: 16px;
    }
    button {
      min-height: 52px;
      padding: 0 18px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      color: #02111f;
      font-weight: 700;
      cursor: pointer;
    }
    .grid {
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
    }
    .label {
      font-size: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 10px;
    }
    pre {
      margin: 0;
      padding: 14px;
      background: #0b1120;
      color: #d1fae5;
      overflow: auto;
      white-space: pre-wrap;
      word-break: break-word;
      min-height: 220px;
    }
    .status {
      margin-top: 10px;
      color: var(--muted);
      min-height: 1.4em;
    }
  </style>
</head>
<body>
  <main class="shell">
    <h1>MCP Gemini Server</h1>
    <p>Send a message, let Gemini plan a tool call, and render the returned result in the browser.</p>
    <form id="chat-form">
      <input id="message" name="message" placeholder="Try: say hello to John" autocomplete="off" />
      <button type="submit">Run</button>
    </form>
    <div class="grid">
      <section class="card">
        <div class="label">Plan / Result</div>
        <pre id="output">Waiting for input...</pre>
      </section>
      <section class="card">
        <div class="label">Status</div>
        <div id="status" class="status">Ready</div>
      </section>
    </div>
  </main>
  <script>
    const form = document.getElementById('chat-form');
    const messageInput = document.getElementById('message');
    const output = document.getElementById('output');
    const status = document.getElementById('status');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const message = messageInput.value.trim();

      if (!message) {
        status.textContent = 'Enter a message first.';
        return;
      }

      status.textContent = 'Running...';
      output.textContent = 'Loading...';

      try {
        const response = await fetch('/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message })
        });

        const data = await response.json();
        output.textContent = JSON.stringify(data, null, 2);
        status.textContent = response.ok ? 'Done' : 'Request failed';
      }
      catch (error) {
        output.textContent = String(error);
        status.textContent = 'Request error';
      }
    });
  </script>
</body>
</html>`);
});

const startOrchestration = async (
  req: express.Request,
  res: express.Response,
) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message required",
      });
    }

    const cmd = await plan(message, context);

    validateToolCall(cmd);

    const steps = normalizeSteps(cmd);
    const runId = randomUUID();

    const run: OrchestrationRun = {
      id: runId,
      message,
      context,
      steps,
      currentStep: 0,
      results: [],
    };

    runs.set(runId, run);

    res.json({
      success: true,
      message: "Orchestration started",
      command: steps[0] ?? null,
      steps: steps,
      isOrchestration: true,
      runId,
      nextStep: steps[0] ?? null,
      totalSteps: steps.length,
    } as OrchestrationResponse);
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

app.post("/chatWithCivil3D/start", startOrchestration);

app.post("/chatWithCivil3D/step", async (req, res) => {
  try {
    const { runId, toolResult } = req.body;

    if (!runId) {
      return res.status(400).json({
        success: false,
        error: "runId required",
      });
    }

    const run = runs.get(runId);

    if (!run) {
      return res.status(404).json({
        success: false,
        error: "run not found",
      });
    }

    if (run.currentStep >= run.steps.length) {
      const compiledAnswer = await synthesizeAnswer(run.message, run.results);

      return res.json({
        success: true,
        message: "All tools executed",
        isOrchestration: true,
        runId,
        steps: run.steps,
        totalSteps: run.steps.length,
        compiledAnswer,
      } as OrchestrationResponse);
    }

    const executedStep = run.steps[run.currentStep];

    run.results.push({
      tool: executedStep.tool,
      args: executedStep.args,
      result: toolResult,
    });

    run.currentStep += 1;

    if (run.currentStep < run.steps.length) {
      return res.json({
        success: true,
        message: `Step ${run.currentStep} of ${run.steps.length} completed`,
        isOrchestration: true,
        runId,
        nextStep: run.steps[run.currentStep],
        totalSteps: run.steps.length,
        steps: run.steps,
      } as OrchestrationResponse);
    }

    const compiledAnswer = await synthesizeAnswer(run.message, run.results);

    runs.delete(runId);

    return res.json({
      success: true,
      message: "All tools executed successfully",
      isOrchestration: true,
      runId,
      steps: run.steps,
      totalSteps: run.steps.length,
      compiledAnswer,
    } as OrchestrationResponse);
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

app.post("/chatWithCivil3D", startOrchestration);

export default app;
