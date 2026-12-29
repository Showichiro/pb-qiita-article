import type { FC } from "hono/jsx";
import { renderer } from "./testUtils";

const Component: FC = () => <div>test</div>;

describe("renderer", () => {
  it("should render component", async () => {
    const results = await renderer(<Component />);
    expect(results.text).toEqual("<div>test</div>");
  });
});
