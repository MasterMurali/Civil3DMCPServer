import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getCorridorsSchema = z.object({});

export const getCorridorsTool: ToolDefinition = {
  name: "get_corridors",

  description: "Get all corridors in the active Civil3D drawing.",

  schema: getCorridorsSchema,
};
