import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const findElementsByParameterSchema = z.object({
  parameter: z.string(),
  value: z.string(),
});

export const findElementsByParameterTool: ToolDefinition = {
  name: "find_elements_by_parameter",

  description: "Find Revit elements where a parameter contains a value.",

  schema: findElementsByParameterSchema,
};
