import { z } from "zod";
import { ToolDefinition } from "../../types/tool";

export const getActiveDocumentSchema = z.object({});

export const getActiveDocumentTool: ToolDefinition = {
	name: "get_active_document",

	description: "Get details of the active Civil3D document for the current user session.",

	schema: getActiveDocumentSchema,
};
