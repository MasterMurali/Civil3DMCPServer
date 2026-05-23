import { countElementsTool } from "./definitions/countElement";
import { elementCountByCategoryTool } from "./definitions/elementCountByCategory";
import { findElementsByParameterTool } from "./definitions/findElementsByParameter";
import { getActiveViewTool } from "./definitions/getActiveView";
import { getCategoriesTool } from "./definitions/getCategories";
import { getElementParametersTool } from "./definitions/getElementParameters";
import { getElementsInActiveViewTool } from "./definitions/getElementsInActiveView";
import { getFamiliesTool } from "./definitions/getFamilies";
import { getLevelsTool } from "./definitions/getLevels";
import { getSelectedElementsTool } from "./definitions/getSelectedElements";
import { getViewsTool } from "./definitions/getViews";

export const toolRegistry: Record<string, any> = {
  count_elements: countElementsTool,
  element_count_by_category: elementCountByCategoryTool,
  find_elements_by_parameter: findElementsByParameterTool,
  get_active_view: getActiveViewTool,
  get_categories: getCategoriesTool,
  get_element_parameters: getElementParametersTool,
  get_elements_in_active_view: getElementsInActiveViewTool,
  get_families: getFamiliesTool,
  get_levels: getLevelsTool,
  get_selected_elements: getSelectedElementsTool,
  get_views: getViewsTool,
};
