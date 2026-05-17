import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getElementsInActiveViewSchema = z.object({});

export const getElementsInActiveViewTool: ToolDefinition = {
  name: "get_elements_in_active_view",

  description: "List elements visible in the active Revit view.",

  schema: getElementsInActiveViewSchema,
};
