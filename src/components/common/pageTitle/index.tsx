import type { FC } from "hono/jsx";

/**
 * @description pageTitle
 * @param {string} label - label
 */
export const PageTitle: FC<{ label: string }> = ({ label }) => {
  return (
    <h1 class="page-title px-4 py-3 text-2xl break-words sm:px-6 sm:py-4 sm:text-4xl lg:px-8">
      {label}
    </h1>
  );
};
