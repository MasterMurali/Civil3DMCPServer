import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getAlignmentDetailsSchema = z
  .object({
    name: z.string().optional(),
    alignmentName: z.string().optional(),
  })
  .refine((args) => Boolean(args.name || args.alignmentName), {
    message: "Either 'name' or 'alignmentName' is required",
  });

export const getAlignmentDetailsTool: ToolDefinition = {
  name: "get_alignment_details",

  description: "Get detailed information for a specific alignment by name.",

  schema: getAlignmentDetailsSchema,
};
