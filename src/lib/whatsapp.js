import { BUSINESS } from "@/lib/constants";
import { formatCurrency, formatArea } from "@/lib/format";

export function buildWhatsAppLink(message, phone = BUSINESS.whatsappNumber) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function buildPropertyWhatsAppLink(property, pageUrl, phone) {
  const lines = [
    `Hi, I'm interested in this property:`,
    property.title,
    `Location: ${property.location_area}, ${property.location_city}`,
    `Area: ${formatArea(property.area_sqft)}`,
    `Rate: ${formatCurrency(property.rate_per_sqft)}/sqft`,
    pageUrl ? pageUrl : null,
  ].filter(Boolean);

  return buildWhatsAppLink(lines.join("\n"), phone);
}

export function buildGenericWhatsAppLink(phone) {
  return buildWhatsAppLink(
    "Hi, I'm looking for a property in Gorakhpur. Can you help me?",
    phone
  );
}
