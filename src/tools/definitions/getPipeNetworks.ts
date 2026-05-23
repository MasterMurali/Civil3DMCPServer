import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getPipeNetworksSchema = z.object({});

export const getPipeNetworksTool: ToolDefinition = {
  name: "get_pipe_networks",

  description: "Get all pipe networks in the active Civil3D drawing.",

  schema: getPipeNetworksSchema,
};
