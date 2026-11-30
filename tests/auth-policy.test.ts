import { describe, it, expect } from "vitest";
import { directSignupEnabled } from "../src/lib/auth-policy";
describe("direct signup policy", () => {
  const settings = { external: { email: true }, disable_signup: false, mailer_autoconfirm: true };
  it("allows direct signup only when all required settings are explicit", () => {
    expect(directSignupEnabled(settings)).toBe(true);
  });
  it("fails closed when confirmation is enabled, signup is disabled, or settings are unknown", () => {
    for (const value of [{...settings, mailer_autoconfirm: false}, {...settings, disable_signup: true}, {...settings, external: {email: false}}, {}, null]) expect(directSignupEnabled(value)).toBe(false);
  });
});
