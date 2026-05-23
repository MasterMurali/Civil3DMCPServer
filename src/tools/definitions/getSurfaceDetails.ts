import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getSurfaceDetailsSchema = z
  .object({
    name: z.string().optional(),
    surfaceName: z.string().optional(),
  })
  .refine((args) => Boolean(args.name || args.surfaceName), {
    message: "Either 'name' or 'surfaceName' is required",
  });

export const getSurfaceDetailsTool: ToolDefinition = {
  name: "get_surface_details",

  description: "Get detailed information for a specific surface by name.",

  schema: getSurfaceDetailsSchema,
};
