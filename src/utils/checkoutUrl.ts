const PAYSTACK_CHECKOUT_HOST = 'checkout.paystack.com'

export function parseTrustedCheckoutUrl(value: string): URL | null {
  try {
    const url = new URL(value)

    if (
      url.protocol !== 'https:' ||
      url.hostname !== PAYSTACK_CHECKOUT_HOST ||
      url.port !== '' ||
      url.username !== '' ||
      url.password !== ''
    ) {
      return null
    }

    return url
  } catch {
    return null
  }
}
