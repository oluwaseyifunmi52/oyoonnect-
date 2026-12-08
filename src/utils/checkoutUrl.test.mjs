import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseTrustedCheckoutUrl } from './checkoutUrl.ts'

describe('parseTrustedCheckoutUrl', () => {
  it('accepts Paystack HTTPS checkout URLs', () => {
    assert.equal(parseTrustedCheckoutUrl('https://checkout.paystack.com/abc123')?.hostname, 'checkout.paystack.com')
  })

  for (const value of [
    'http://checkout.paystack.com/abc123',
    'https://checkout.paystack.com.attacker.example/abc123',
    'https://attacker.example/checkout.paystack.com',
    'https://user@checkout.paystack.com/abc123',
    'https://checkout.paystack.com:8443/abc123',
    'not a URL',
  ]) {
    it(`rejects untrusted URL ${value}`, () => {
      assert.equal(parseTrustedCheckoutUrl(value), null)
    })
  }
})
