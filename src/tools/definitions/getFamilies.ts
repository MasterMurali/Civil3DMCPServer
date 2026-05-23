import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getFamiliesSchema = z.object({});

export const getFamiliesTool: ToolDefinition = {
  name: "get_families",

  description: "List Revit families.",

  schema: getFamiliesSchema,
};
