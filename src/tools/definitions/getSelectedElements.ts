import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getSelectedElementsSchema = z.object({});

export const getSelectedElementsTool: ToolDefinition = {
  name: "get_selected_elements",

  description: "Get currently selected Revit elements.",

  schema: getSelectedElementsSchema,
};
