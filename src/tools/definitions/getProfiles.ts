import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getProfilesSchema = z
  .object({
    alignmentName: z.string().optional(),
    name: z.string().optional(),
  })
  .refine((args) => Boolean(args.alignmentName || args.name), {
    message: "Either 'alignmentName' or 'name' is required",
  });

export const getProfilesTool: ToolDefinition = {
  name: "get_profiles",

  description: "Get all profiles for a specific alignment.",

  schema: getProfilesSchema,
};
