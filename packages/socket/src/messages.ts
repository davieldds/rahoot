import { getMessages } from "@rahoot/common/i18n"
import { createAuthValidators } from "@rahoot/common/validators/auth"

export const messages = getMessages(process.env.RAHOOT_LOCALE)

export const { usernameValidator, inviteCodeValidator } =
  createAuthValidators(messages)
