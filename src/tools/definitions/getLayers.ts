import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getLayersSchema = z.object({});

export const getLayersTool: ToolDefinition = {
  name: "get_layers",

  description: "Get all layers in the active Civil3D drawing.",

  schema: getLayersSchema,
};
