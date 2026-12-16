/** « 06 12 34 56 78 » → « tel:0612345678 » */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
