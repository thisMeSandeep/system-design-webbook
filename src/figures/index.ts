import { apiDesign } from "./apiDesign";
import { approaching } from "./approaching";
import { asynchronous } from "./asynchronous";
import { caching } from "./caching";
import { consistency } from "./consistency";
import type { Figure } from "./kit";
import { observability } from "./observability";
import { realTime } from "./realTime";
import { reliability } from "./reliability";
import { requestPath } from "./requestPath";
import { scalingData } from "./scalingData";
import { scalingServices } from "./scalingServices";
import { security } from "./security";
import { storingData } from "./storingData";
import { walkthroughs } from "./walkthroughs";

// Pages refer to these by name: <Figure name="smallest-design">
export const figures: Record<string, Figure> = {
  ...approaching,
  ...requestPath,
  ...apiDesign,
  ...storingData,
  ...scalingData,
  ...caching,
  ...scalingServices,
  ...reliability,
  ...asynchronous,
  ...consistency,
  ...realTime,
  ...security,
  ...observability,
  ...walkthroughs,
};
