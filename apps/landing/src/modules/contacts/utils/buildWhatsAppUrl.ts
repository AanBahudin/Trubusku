type BuildWhatsAppUrlParams = {
  number: string
  name: string
  message: string
}

export const buildWhatsAppUrl = ({ number, name, message }: BuildWhatsAppUrlParams) => {
  const text = `Halo, saya ${name}.\n\n${message}`
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}