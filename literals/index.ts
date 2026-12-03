import { createTranslator } from "use-intl/core";

import messages from "./es.json";

export const locale = "es";

export const t = createTranslator({ locale, messages });
