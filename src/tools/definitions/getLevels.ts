import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getLevelsSchema = z.object({});

export const getLevelsTool: ToolDefinition = {
  name: "get_levels",

  description: "List Revit levels.",

  schema: getLevelsSchema,
};
