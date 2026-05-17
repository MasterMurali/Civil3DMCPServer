import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getElementParametersSchema = z.object({
  elementId: z.number(),
});

export const getElementParametersTool: ToolDefinition = {
  name: "get_element_parameters",

  description: `Retrieve all parameters from a Revit element.`,

  schema: getElementParametersSchema,
};
