import * as v from "valibot";

export const nonEmptyText = v.pipe(v.string(), v.trim(), v.nonEmpty());
