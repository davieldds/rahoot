import type { Messages } from "@rahoot/common/i18n"
import z from "zod"

export function createAuthValidators(messages: Messages) {
  return {
    usernameValidator: z
      .string(messages.usernameMustBeText)
      .min(4, messages.usernameTooShort(4))
      .max(20, messages.usernameTooLong(20)),
    inviteCodeValidator: z
      .string(messages.invalidInviteCode)
      .length(6, messages.invalidInviteCode),
  }
}
