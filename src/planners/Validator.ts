import { getActiveDocumentSchema } from "../tools/definitions/getActiveDocument";
import { getSelectedObjectsSchema } from "../tools/definitions/getSelectedObjects";
import { getSurfacesSchema } from "../tools/definitions/getSurfaces";
import { getSurfaceDetailsSchema } from "../tools/definitions/getSurfaceDetails";
import { getAlignmentsSchema } from "../tools/definitions/getAlignments";
import { getAlignmentDetailsSchema } from "../tools/definitions/getAlignmentDetails";
import { getProfilesSchema } from "../tools/definitions/getProfiles";
import { getPipeNetworksSchema } from "../tools/definitions/getPipeNetworks";
import { getCorridorsSchema } from "../tools/definitions/getCorridors";
import { getDrawingInfoSchema } from "../tools/definitions/getDrawingInfo";
import { getLayersSchema } from "../tools/definitions/getLayers";

function validateSingleToolCall(cmd: any) {
  switch (cmd.tool) {
    case "get_active_document":
      return getActiveDocumentSchema.parse(cmd.args);

    case "get_selected_objects":
      return getSelectedObjectsSchema.parse(cmd.args);

    case "get_surfaces":
      return getSurfacesSchema.parse(cmd.args);

    case "get_surface_details":
      return getSurfaceDetailsSchema.parse(cmd.args);

    case "get_alignments":
      return getAlignmentsSchema.parse(cmd.args);

    case "get_alignment_details":
      return getAlignmentDetailsSchema.parse(cmd.args);

    case "get_profiles":
      return getProfilesSchema.parse(cmd.args);

    case "get_pipe_networks":
      return getPipeNetworksSchema.parse(cmd.args);

    case "get_corridors":
      return getCorridorsSchema.parse(cmd.args);

    case "get_drawing_info":
      return getDrawingInfoSchema.parse(cmd.args);

    case "get_layers":
      return getLayersSchema.parse(cmd.args);

    default:
      throw new Error("Unknown tool");
  }
}

export function validateToolCall(cmd: any) {
  if (Array.isArray(cmd?.steps)) {
    for (const step of cmd.steps) {
      validateSingleToolCall(step);
    }
    return true;
  }

  return validateSingleToolCall(cmd);
}
