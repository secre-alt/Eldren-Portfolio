export const roleText = 'Web developer & digital artist'

export function nextTypingFrame({ length, deleting }, total) {
  const nextLength = length + (deleting ? -1 : 1)
  const nextDeleting = nextLength === total ? true : nextLength === 0 ? false : deleting
  const delay = nextLength === total ? 1200 : nextLength === 0 ? 400 : nextDeleting ? 40 : 80
  return { length: nextLength, deleting: nextDeleting, delay }
}
