import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getSelectedObjectsSchema = z.object({});

export const getSelectedObjectsTool: ToolDefinition = {
  name: "get_selected_objects",

  description: "Get information about currently selected Civil3D objects.",

  schema: getSelectedObjectsSchema,
};
