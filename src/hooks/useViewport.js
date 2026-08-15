export function getIsMobile() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 680;
}

export function getIsTouch() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: coarse)').matches;
}
