/**
 * Layout contract shared by the ranking React island and its Hono fallback.
 *
 * This file is `.tsx` so Tailwind's tsx content glob can see the class literals.
 */

export const rankingIslandClass = "react-island";
export const rankingCardExtraClass = "gap-4 p-4";
export const rankingFormClass = "query-form";
export const rankingActionClass =
  "flex min-h-11 min-w-28 items-center justify-center whitespace-nowrap sm:min-h-9";
export const rankingResultsClass = "overflow-x-auto";
export const rankingLinkClass = "underline underline-offset-4";
export const rankingChartFrameClass = "h-[320px] w-full min-w-0";

export const rankingFieldId = (name: string) => `ranking-${name}`;
