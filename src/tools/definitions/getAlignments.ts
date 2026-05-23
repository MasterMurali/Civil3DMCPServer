import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getAlignmentsSchema = z.object({});

export const getAlignmentsTool: ToolDefinition = {
  name: "get_alignments",

  description: "Get all alignments in the active Civil3D drawing.",

  schema: getAlignmentsSchema,
};
