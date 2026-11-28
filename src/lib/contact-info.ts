/** Business contact details: the defaults for the Contact page, homepage and footer. */
export const CONTACT = {
  address: "195 Lombardy St, Brooklyn, NY 11222",
  phone: "(718) 222-8739",
  email: "Newgen888@aol.com",
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const mailHref = (email: string) => `mailto:${email}`;
export const mapsHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
