import React from "react";
import type { Metadata } from "next";
import PriceCalculatorFunnel from "@/components/PriceCalculatorFunnel";

export const metadata: Metadata = {
  title: "Antalya Medical Tourism Price Calculator | Cosmetocity",
  description:
    "Calculate your personalized Antalya medical tourism package price in 30 seconds. Hair Transplant, Hollywood Smile Dental, Rhinoplasty, Gastric Sleeve & Body Contouring with VIP WhatsApp doctor assessment.",
  alternates: {
    canonical: "https://cosmetocity.online/pricecalculator",
  },
  openGraph: {
    title: "Antalya Medical Tourism Price Calculator | Cosmetocity",
    description:
      "Get an instant estimate for Hair Transplant, Dental Aesthetics, Rhinoplasty, Gastric Sleeve & Body Contouring in Antalya, Turkey.",
    url: "https://cosmetocity.online/pricecalculator",
    siteName: "CosmetoCity",
    type: "website",
  },
};

export default function PriceCalculatorPage() {
  return <PriceCalculatorFunnel />;
}
