import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getCategoriesSchema = z.object({});

export const getCategoriesTool: ToolDefinition = {
  name: "get_categories",

  description: "List available Revit categories.",

  schema: getCategoriesSchema,
};
