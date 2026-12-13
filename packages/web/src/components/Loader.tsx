import { useMessages } from "@rahoot/web/contexts/localeProvider"
import loader from "@rahoot/web/assets/loader.svg"
import Image from "next/image"

type Props = {
  className?: string
}

const Loader = ({ className }: Props) => {
  const messages = useMessages()

  return (
    <Image className={className} alt={messages.loaderAlt} src={loader} />
  )
}

export default Loader
