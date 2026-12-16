import { email } from './data'

export async function submitInquiry(data) {
  const response = await fetch('https://formsubmit.co/ajax/' + email, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(Object.fromEntries(data)),
    signal: AbortSignal.timeout(20000),
  })
  const result = await response.json()
  // FormSubmit can report an activation or delivery error with HTTP 200.
  if (!response.ok || (result.success !== true && result.success !== 'true')) {
    throw new Error('Inquiry was not accepted')
  }
}
