import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const elementCountByCategorySchema = z.object({});

export const elementCountByCategoryTool: ToolDefinition = {
  name: "element_count_by_category",

  description:
    "Count Revit elements grouped by category and return the totals sorted descending.",

  schema: elementCountByCategorySchema,
};
