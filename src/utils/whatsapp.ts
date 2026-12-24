export interface WhatsAppBookingParams {
  chamberName?: string;
  serviceTitle?: string;
  patientName?: string;
  preferredDate?: string;
  notes?: string;
}

const WHATSAPP_NUMBER = "8801718146276";

export function getWhatsAppBookingUrl(params?: WhatsAppBookingParams): string {
  if (!params) {
    const defaultMsg = encodeURIComponent(
      "Hello Prof. Dr. M. H. M. Delwar Hossain,\nI would like to book an appointment for consultation. Please share available serial slots."
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMsg}`;
  }

  const parts = ["Hello Prof. Dr. M. H. M. Delwar Hossain,"];
  parts.push("I would like to request an appointment:");

  if (params.patientName && params.patientName.trim()) {
    parts.push(`- Patient Name: ${params.patientName.trim()}`);
  }
  if (params.chamberName && params.chamberName.trim()) {
    parts.push(`- Preferred Chamber: ${params.chamberName.trim()}`);
  }
  if (params.serviceTitle && params.serviceTitle.trim()) {
    parts.push(`- Consultation/Service: ${params.serviceTitle.trim()}`);
  }
  if (params.preferredDate && params.preferredDate.trim()) {
    parts.push(`- Preferred Date: ${params.preferredDate.trim()}`);
  }
  if (params.notes && params.notes.trim()) {
    parts.push(`- Notes/Symptoms: ${params.notes.trim()}`);
  }

  parts.push("\nPlease let me know the available visiting time and serial. Thank you.");

  const encoded = encodeURIComponent(parts.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function openWhatsAppBooking(params?: WhatsAppBookingParams): void {
  const url = getWhatsAppBookingUrl(params);
  window.open(url, "_blank", "noopener,noreferrer");
}
