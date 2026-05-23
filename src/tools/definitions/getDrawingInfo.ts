import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getDrawingInfoSchema = z.object({});

export const getDrawingInfoTool: ToolDefinition = {
  name: "get_drawing_info",

  description: "Get general information about the active Civil3D drawing.",

  schema: getDrawingInfoSchema,
};
