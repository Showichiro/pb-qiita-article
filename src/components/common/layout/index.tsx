import type { Child, FC } from "hono/jsx";

export const PageLayout: FC<{ children: Child }> = ({ children }) => {
  return (
    <div class="page-layout mt-6 px-4 sm:mt-10 sm:px-6 lg:px-8">{children}</div>
  );
};
