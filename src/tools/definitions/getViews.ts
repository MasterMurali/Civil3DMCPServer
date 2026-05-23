import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getViewsSchema = z.object({});

export const getViewsTool: ToolDefinition = {
  name: "get_views",

  description: "List non-template Revit views.",

  schema: getViewsSchema,
};
