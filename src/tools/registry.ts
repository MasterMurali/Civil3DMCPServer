import { getActiveDocumentTool } from "./definitions/getActiveDocument";
import { getSelectedObjectsTool } from "./definitions/getSelectedObjects";
import { getSurfacesTool } from "./definitions/getSurfaces";
import { getSurfaceDetailsTool } from "./definitions/getSurfaceDetails";
import { getAlignmentsTool } from "./definitions/getAlignments";
import { getAlignmentDetailsTool } from "./definitions/getAlignmentDetails";
import { getProfilesTool } from "./definitions/getProfiles";
import { getPipeNetworksTool } from "./definitions/getPipeNetworks";
import { getCorridorsTool } from "./definitions/getCorridors";
import { getDrawingInfoTool } from "./definitions/getDrawingInfo";
import { getLayersTool } from "./definitions/getLayers";

export const toolRegistry: Record<string, any> = {
  get_active_document: getActiveDocumentTool,
  get_selected_objects: getSelectedObjectsTool,
  get_surfaces: getSurfacesTool,
  get_surface_details: getSurfaceDetailsTool,
  get_alignments: getAlignmentsTool,
  get_alignment_details: getAlignmentDetailsTool,
  get_profiles: getProfilesTool,
  get_pipe_networks: getPipeNetworksTool,
  get_corridors: getCorridorsTool,
  get_drawing_info: getDrawingInfoTool,
  get_layers: getLayersTool,
};
