"use client"

import { getMessages } from "@rahoot/common/i18n"
import { createContext, PropsWithChildren, useContext, useMemo } from "react"

const MessagesContext = createContext(getMessages())

export function LocaleProvider({
  locale,
  children,
}: PropsWithChildren<{ locale: string }>) {
  const messages = useMemo(() => getMessages(locale), [locale])
  return (
    <MessagesContext.Provider value={messages}>
      {children}
    </MessagesContext.Provider>
  )
}

export function useMessages() {
  return useContext(MessagesContext)
}
