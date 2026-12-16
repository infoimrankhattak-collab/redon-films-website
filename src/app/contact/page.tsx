import type { Metadata } from "next";
import ContactBrief from "@/components/ContactBrief";

export const metadata: Metadata = {
  title: "Contact · Redon Films",
  description: "Start a project with Redon Films. Email, WhatsApp or call the studio, or build a short brief to share with our team.",
};

export default function ContactPage() {
  return <ContactBrief />;
}
