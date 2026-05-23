import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getActiveViewSchema = z.object({});

export const getActiveViewTool: ToolDefinition = {
  name: "get_active_view",

  description: "Get details of the current active Revit view.",

  schema: getActiveViewSchema,
};
