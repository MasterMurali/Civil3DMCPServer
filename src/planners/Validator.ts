import { countElementsSchema } from "../tools/definitions/countElement";
import { elementCountByCategorySchema } from "../tools/definitions/elementCountByCategory";
import { findElementsByParameterSchema } from "../tools/definitions/findElementsByParameter";
import { getActiveViewSchema } from "../tools/definitions/getActiveView";
import { getCategoriesSchema } from "../tools/definitions/getCategories";
import { getElementParametersSchema } from "../tools/definitions/getElementParameters";
import { getElementsInActiveViewSchema } from "../tools/definitions/getElementsInActiveView";
import { getFamiliesSchema } from "../tools/definitions/getFamilies";
import { getLevelsSchema } from "../tools/definitions/getLevels";
import { getSelectedElementsSchema } from "../tools/definitions/getSelectedElements";
import { getViewsSchema } from "../tools/definitions/getViews";

function validateSingleToolCall(cmd: any) {
  switch (cmd.tool) {
    case "count_elements":
      return countElementsSchema.parse(cmd.args);

    case "element_count_by_category":
      return elementCountByCategorySchema.parse(cmd.args);

    case "find_elements_by_parameter":
      return findElementsByParameterSchema.parse(cmd.args);

    case "get_active_view":
      return getActiveViewSchema.parse(cmd.args);

    case "get_categories":
      return getCategoriesSchema.parse(cmd.args);

    case "get_element_parameters":
      return getElementParametersSchema.parse(cmd.args);

    case "get_elements_in_active_view":
      return getElementsInActiveViewSchema.parse(cmd.args);

    case "get_families":
      return getFamiliesSchema.parse(cmd.args);

    case "get_levels":
      return getLevelsSchema.parse(cmd.args);

    case "get_selected_elements":
      return getSelectedElementsSchema.parse(cmd.args);

    case "get_views":
      return getViewsSchema.parse(cmd.args);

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
