/** Shared between the contact form and the /api/contact route. */

export const inquiryTypes = [
  { id: "event", label: "Event / catering", event: true },
  { id: "private-party", label: "Birthday, shower or private party", event: true },
  { id: "corporate", label: "Work or corporate event", event: true },
  { id: "wedding", label: "Wedding", event: true },
  { id: "popup", label: "Pop-up, market or festival", event: true },
  { id: "collab", label: "Collab or partnership", event: false },
  { id: "question", label: "General question", event: false },
  { id: "other", label: "Something else", event: false },
] as const;

export const drinkInterests = [
  "Espresso & lattes",
  "Matcha",
  "Cereal Killer drinks",
  "Essentials",
  "Hot drinks",
  "A themed menu for the event",
  "Not sure yet — help me choose",
];

export const venueTypes = ["Outdoor", "Indoor", "Parking lot / street", "Not sure yet"];

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  inquiry: string;
  eventDate: string;
  startTime: string;
  hours: string;
  guests: string;
  location: string;
  venue: string;
  power: string;
  parking: string;
  drinks: string[];
  budget: string;
  heardFrom: string;
  message: string;
  company?: string; // honeypot — must stay empty
};

export const isEventInquiry = (id: string) =>
  inquiryTypes.some((t) => t.id === id && t.event);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(p: Partial<ContactPayload>): Record<string, string> {
  const e: Record<string, string> = {};
  if (!p.name?.trim()) e.name = "Please add your name.";
  if (!p.email?.trim()) e.email = "Please add your email so they can reply.";
  else if (!EMAIL.test(p.email.trim())) e.email = "That email doesn’t look right.";
  if (p.phone && p.phone.replace(/\D/g, "").length < 10) e.phone = "Please use a 10-digit phone number.";
  if (!p.inquiry) e.inquiry = "Pick what this is about.";
  if (p.inquiry && isEventInquiry(p.inquiry)) {
    if (!p.eventDate) e.eventDate = "Add the event date (a best guess is fine).";
    if (!p.location?.trim()) e.location = "Add the city or address.";
    if (!p.guests?.trim()) e.guests = "Add a rough guest count.";
  }
  if (!p.message?.trim() || p.message.trim().length < 10)
    e.message = "Tell them a little more (at least 10 characters).";
  for (const [k, v] of Object.entries(p)) {
    if (typeof v === "string" && v.length > 3000) e[k] = "That’s a bit long — please shorten it.";
  }
  return e;
}

export const labels: Record<keyof ContactPayload, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  preferredContact: "Best way to reach",
  inquiry: "Inquiry",
  eventDate: "Event date",
  startTime: "Start time",
  hours: "Service length",
  guests: "Guest count",
  location: "Location",
  venue: "Setting",
  power: "Power available",
  parking: "Room to park a trailer",
  drinks: "Drink interests",
  budget: "Budget",
  heardFrom: "Heard about us",
  message: "Message",
  company: "",
};
