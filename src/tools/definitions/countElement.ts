import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const countElementsSchema = z.object({
  category: z.string(),
});

export const countElementsTool: ToolDefinition = {
  name: "count_elements",

  description: `
Count Revit elements by category.

Examples:
- Walls
- Doors
- Windows
- Floors
`,

  schema: countElementsSchema,
};
