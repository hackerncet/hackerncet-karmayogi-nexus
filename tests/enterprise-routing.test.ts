import { describe, expect, it } from "vitest";
import { isWorkspacePath, roleHome } from "../src/lib/routes";
describe("enterprise landing", () => {
  it("routes each trusted membership to its workspace", () => {
    expect(roleHome("learner")).toBe("/dashboard");
    expect(roleHome("trainer")).toBe("/trainer");
    expect(roleHome("department_admin")).toBe("/admin");
    expect(roleHome("platform_admin")).toBe("/admin");
    expect(isWorkspacePath("/workspace")).toBe(true);
    expect(isWorkspacePath("/workspace/invalid")).toBe(false);
  });
});
