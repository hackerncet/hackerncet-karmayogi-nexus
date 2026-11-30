import { z } from "zod";
const authSettings = z.object({
  external: z.object({ email: z.literal(true) }),
  disable_signup: z.literal(false),
  mailer_autoconfirm: z.literal(true),
});
export function directSignupEnabled(settings: unknown): boolean {
  return authSettings.safeParse(settings).success;
}
