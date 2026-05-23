import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getSurfacesSchema = z.object({});

export const getSurfacesTool: ToolDefinition = {
  name: "get_surfaces",

  description: "Get all surfaces in the active Civil3D drawing.",

  schema: getSurfacesSchema,
};
