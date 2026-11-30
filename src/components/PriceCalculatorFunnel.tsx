"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  UserCheck,
  Smile,
  Sparkles,
  Scale,
  Activity,
  Heart,
  Calendar,
  Clock,
  Search,
  Crown,
  Stethoscope,
  Globe,
  Plane,
  Compass,
  MapPin,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/content";
import { trackWhatsAppClick } from "@/lib/analytics";

interface TreatmentOption {
  id: string;
  label: string;
  subtitle: string;
  priceRange: string;
  icon: "hair" | "dental" | "rhinoplasty" | "bariatric" | "tummy" | "breast";
}

const TREATMENT_OPTIONS: TreatmentOption[] = [
  {
    id: "hair-transplant",
    label: "Hair Transplant",
    subtitle: "Sapphire FUE & DHI • Up to 5,000+ Grafts",
    priceRange: "€2,200 – €3,200",
    icon: "hair",
  },
  {
    id: "dental",
    label: "Dental / Hollywood Smile",
    subtitle: "Swiss E-Max Veneers, Crowns & Implants",
    priceRange: "€2,500 – €4,500",
    icon: "dental",
  },
  {
    id: "rhinoplasty",
    label: "Rhinoplasty (Nose Job)",
    subtitle: "Ultrasonic Piezo • Primary & Revision",
    priceRange: "€3,000 – €4,500",
    icon: "rhinoplasty",
  },
  {
    id: "gastric-sleeve",
    label: "Gastric Sleeve / Bariatric",
    subtitle: "Laparoscopic Sleeve, Bypass & Balloon",
    priceRange: "€3,200 – €4,200",
    icon: "bariatric",
  },
  {
    id: "tummy-tuck",
    label: "Tummy Tuck / Body Contouring",
    subtitle: "Abdominoplasty, Vaser 360 & Mommy Makeover",
    priceRange: "€3,500 – €5,000",
    icon: "tummy",
  },
  {
    id: "breast-other",
    label: "Breast Aesthetics / Other",
    subtitle: "Augmentation, Lift, Facelift & Custom Procedures",
    priceRange: "Custom Quote",
    icon: "breast",
  },
];

const TIMELINE_OPTIONS = [
  {
    id: "within-1-month",
    label: "Within 1 month",
    subtitle: "Priority surgical dates & express planning",
    icon: "fast" as const,
  },
  {
    id: "1-3-months",
    label: "In 1–3 months",
    subtitle: "Most popular planning window for flights & hotel",
    icon: "calendar" as const,
  },
  {
    id: "3-6-months",
    label: "In 3–6 months",
    subtitle: "Plan ahead and lock in current package rates",
    icon: "clock" as const,
  },
  {
    id: "researching",
    label: "Just researching prices",
    subtitle: "Explore options with zero obligation",
    icon: "search" as const,
  },
];

const PACKAGE_OPTIONS = [
  {
    id: "all-inclusive-vip",
    label: "All-Inclusive VIP",
    fullLabel: "All-Inclusive VIP (Procedure + 4-Star Hotel + VIP Transfers)",
    subtitle: "Procedure + 4-Star Hotel + VIP Airport & Clinic Transfers",
    badge: "MOST POPULAR",
    icon: "vip" as const,
  },
  {
    id: "medical-only",
    label: "Medical Only",
    fullLabel: "Medical Only (Procedure + Clinic Transfers)",
    subtitle: "Procedure + Clinic Transfers (Arrange your own hotel)",
    badge: "FLEXIBLE",
    icon: "medical" as const,
  },
];

const REGION_OPTIONS = [
  {
    id: "uk-europe",
    label: "UK / Europe",
    subtitle: "Direct 3–4h flights to Antalya (AYT)",
    flag: "🇬🇧 🇪🇺",
    icon: "plane" as const,
  },
  {
    id: "usa-canada",
    label: "USA / Canada",
    subtitle: "International VIP arrival coordination",
    flag: "🇺🇸 🇨🇦",
    icon: "globe" as const,
  },
  {
    id: "australia",
    label: "Australia",
    subtitle: "Tailored long-haul recovery itineraries",
    flag: "🇦🇺",
    icon: "compass" as const,
  },
  {
    id: "other",
    label: "Other",
    subtitle: "Worldwide patient concierge desk",
    flag: "🌍",
    icon: "map" as const,
  },
];

const PACKAGE_INCLUSIONS = [
  "Surgeon Consultation",
  "VIP Airport Transfers",
  "4-Star Hotel",
  "Personal Translator",
  "24/7 Post-Op Support",
];

export default function PriceCalculatorFunnel() {
  // Steps: 1..4 = questions, 5 = calculating animation (0.8s), 6 = results
  const [step, setStep] = useState<number>(1);
  const [selectedTreatment, setSelectedTreatment] =
    useState<TreatmentOption | null>(null);
  const [selectedTimeline, setSelectedTimeline] = useState<string>("");
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const progressPercentage =
    step === 1
      ? 25
      : step === 2
      ? 50
      : step === 3
      ? 75
      : step === 4
      ? 92
      : 100;

  const handleSelectTreatment = (option: TreatmentOption) => {
    setSelectedTreatment(option);
    setStep(2);
  };

  const handleSelectTimeline = (label: string) => {
    setSelectedTimeline(label);
    setStep(3);
  };

  const handleSelectPackage = (fullLabel: string) => {
    setSelectedPackage(fullLabel);
    setStep(4);
  };

  const handleSelectRegion = (label: string) => {
    setSelectedRegion(label);
    setStep(5);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStep(6);
    }, 800);
  };

  const handleBack = () => {
    if (step > 1 && step <= 4) {
      setStep((prev) => prev - 1);
    } else if (step === 6) {
      setStep(4);
    }
  };

  const handleRestart = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSelectedTreatment(null);
    setSelectedTimeline("");
    setSelectedPackage("");
    setSelectedRegion("");
    setStep(1);
  };

  const treatmentName = selectedTreatment?.label || "Medical Treatment";
  const priceRange = selectedTreatment?.priceRange || "Custom Quote";

  const whatsappMessage = `Hi Cosmetocity! I just used your Price Calculator. Treatment: ${treatmentName}, Timeline: ${selectedTimeline}, Package: ${selectedPackage}, From: ${selectedRegion}. Could you share an exact quote and doctor assessment?`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const renderTreatmentIcon = (icon: TreatmentOption["icon"]) => {
    switch (icon) {
      case "hair":
        return <UserCheck className="w-6 h-6" />;
      case "dental":
        return <Smile className="w-6 h-6" />;
      case "rhinoplasty":
        return <Sparkles className="w-6 h-6" />;
      case "bariatric":
        return <Scale className="w-6 h-6" />;
      case "tummy":
        return <Activity className="w-6 h-6" />;
      case "breast":
        return <Heart className="w-6 h-6" />;
    }
  };

  const renderTimelineIcon = (
    icon: (typeof TIMELINE_OPTIONS)[number]["icon"]
  ) => {
    switch (icon) {
      case "fast":
        return <Plane className="w-6 h-6" />;
      case "calendar":
        return <Calendar className="w-6 h-6" />;
      case "clock":
        return <Clock className="w-6 h-6" />;
      case "search":
        return <Search className="w-6 h-6" />;
    }
  };

  const renderRegionIcon = (icon: (typeof REGION_OPTIONS)[number]["icon"]) => {
    switch (icon) {
      case "plane":
        return <Plane className="w-5 h-5" />;
      case "globe":
        return <Globe className="w-5 h-5" />;
      case "compass":
        return <Compass className="w-5 h-5" />;
      case "map":
        return <MapPin className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cosmeto-sand via-cosmeto-sandLight to-white text-cosmeto-charcoal">
      {/* Minimal Distraction-Free Header: Logo + Progress Bar Only */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-cosmeto-sandBorder shadow-sm">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-cosmeto-green group-hover:bg-cosmeto-teal transition flex items-center justify-center text-white font-bold text-lg shadow-sm border-2 border-white">
              C
            </div>
            <div>
              <span className="block text-base sm:text-lg font-bold tracking-wider text-cosmeto-charcoal leading-none">
                COSMETO<span className="text-cosmeto-green">CITY</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-cosmeto-teal font-bold mt-0.5">
                ANTALYA • TURKEY
              </span>
            </div>
          </Link>

          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cosmeto-sand text-cosmeto-teal text-xs font-bold">
              {step <= 4
                ? `Step ${step} of 4`
                : step === 5
                ? "Calculating..."
                : "Estimate Ready"}
            </span>
          </div>
        </div>

        {/* Sleek Top Progress Bar */}
        <div className="w-full h-1.5 bg-cosmeto-sand overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cosmeto-green to-cosmeto-teal transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </header>

      {/* Main Centered Funnel Container */}
      <main className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-2xl mx-auto">
          {/* Top Trust Pill on Question Steps */}
          {step <= 4 && (
            <div className="flex items-center justify-between gap-2 mb-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cosmeto-sand border border-cosmeto-sandBorder text-xs sm:text-sm font-bold text-cosmeto-charcoal transition shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4 text-cosmeto-teal" />
                  <span>Back</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cosmeto-green/15 text-cosmeto-greenDark text-[11px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-cosmeto-green" />
                  <span>30-Second Free Price Estimate</span>
                </span>
              )}

              <span className="text-xs font-semibold text-cosmeto-teal">
                {progressPercentage}% Complete
              </span>
            </div>
          )}

          {/* STEP 1: TREATMENT */}
          {step === 1 && (
            <section className="space-y-6">
              <div className="text-center space-y-2">
                <h1 className="text-2xl sm:text-4xl font-bold text-cosmeto-charcoal leading-tight">
                  Which treatment are you interested in?
                </h1>
                <p className="text-sm sm:text-base text-cosmeto-body">
                  Tap a procedure below to calculate your personalized Antalya
                  package.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TREATMENT_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectTreatment(option)}
                    className="group w-full text-left p-5 rounded-2xl bg-white hover:bg-cosmeto-green/5 border-2 border-cosmeto-sandBorder hover:border-cosmeto-green active:scale-[0.99] transition shadow-sm hover:shadow-md flex items-center gap-4 min-h-[84px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-cosmeto-sand group-hover:bg-cosmeto-green text-cosmeto-teal group-hover:text-white flex items-center justify-center shrink-0 transition">
                      {renderTreatmentIcon(option.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-base font-bold text-cosmeto-charcoal group-hover:text-cosmeto-greenDark transition leading-snug">
                        {option.label}
                      </span>
                      <span className="block text-xs text-cosmeto-body mt-0.5 leading-snug">
                        {option.subtitle}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-cosmeto-taupe group-hover:text-cosmeto-green shrink-0 transition" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 2: TIMELINE */}
          {step === 2 && (
            <section className="space-y-6">
              <div className="text-center space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-cosmeto-teal/10 text-cosmeto-teal text-xs font-bold">
                  {selectedTreatment?.label}
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold text-cosmeto-charcoal leading-tight">
                  When are you planning to travel to Antalya?
                </h1>
                <p className="text-sm sm:text-base text-cosmeto-body">
                  Select your approximate travel window.
                </p>
              </div>

              <div className="space-y-3.5">
                {TIMELINE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectTimeline(option.label)}
                    className="group w-full text-left p-5 rounded-2xl bg-white hover:bg-cosmeto-green/5 border-2 border-cosmeto-sandBorder hover:border-cosmeto-green active:scale-[0.99] transition shadow-sm hover:shadow-md flex items-center gap-4 min-h-[78px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-cosmeto-sand group-hover:bg-cosmeto-green text-cosmeto-teal group-hover:text-white flex items-center justify-center shrink-0 transition">
                      {renderTimelineIcon(option.icon)}
                    </div>
                    <div className="flex-1">
                      <span className="block text-base sm:text-lg font-bold text-cosmeto-charcoal group-hover:text-cosmeto-greenDark transition">
                        {option.label}
                      </span>
                      <span className="block text-xs sm:text-sm text-cosmeto-body mt-0.5">
                        {option.subtitle}
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-cosmeto-taupe group-hover:text-cosmeto-green shrink-0 transition" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 3: PACKAGE */}
          {step === 3 && (
            <section className="space-y-6">
              <div className="text-center space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-cosmeto-teal/10 text-cosmeto-teal text-xs font-bold">
                  {selectedTreatment?.label} • {selectedTimeline}
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold text-cosmeto-charcoal leading-tight">
                  What type of package do you prefer?
                </h1>
                <p className="text-sm sm:text-base text-cosmeto-body">
                  Choose between our all-inclusive hotel experience or medical
                  care only.
                </p>
              </div>

              <div className="space-y-4">
                {PACKAGE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectPackage(option.fullLabel)}
                    className="group w-full text-left p-6 rounded-3xl bg-white hover:bg-cosmeto-green/5 border-2 border-cosmeto-sandBorder hover:border-cosmeto-green active:scale-[0.99] transition shadow-sm hover:shadow-lg flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-cosmeto-sand group-hover:bg-cosmeto-green text-cosmeto-teal group-hover:text-white flex items-center justify-center shrink-0 transition">
                      {option.icon === "vip" ? (
                        <Crown className="w-7 h-7" />
                      ) : (
                        <Stethoscope className="w-7 h-7" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-cosmeto-green/15 text-cosmeto-greenDark text-[10px] font-extrabold uppercase tracking-wider">
                        {option.badge}
                      </span>
                      <span className="block text-lg font-bold text-cosmeto-charcoal group-hover:text-cosmeto-greenDark transition">
                        {option.label}
                      </span>
                      <span className="block text-xs sm:text-sm text-cosmeto-body">
                        {option.subtitle}
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-cosmeto-taupe group-hover:text-cosmeto-green shrink-0 transition" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 4: REGION */}
          {step === 4 && (
            <section className="space-y-6">
              <div className="text-center space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-cosmeto-teal/10 text-cosmeto-teal text-xs font-bold">
                  Final Step
                </span>
                <h1 className="text-2xl sm:text-4xl font-bold text-cosmeto-charcoal leading-tight">
                  Where will you be traveling from?
                </h1>
                <p className="text-sm sm:text-base text-cosmeto-body">
                  We match you with a dedicated patient coordinator for your
                  region.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {REGION_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectRegion(option.label)}
                    className="group w-full text-left p-5 rounded-2xl bg-white hover:bg-cosmeto-green/5 border-2 border-cosmeto-sandBorder hover:border-cosmeto-green active:scale-[0.99] transition shadow-sm hover:shadow-md flex items-center gap-4 min-h-[84px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-cosmeto-sand group-hover:bg-cosmeto-green text-cosmeto-teal group-hover:text-white flex items-center justify-center shrink-0 transition">
                      {renderRegionIcon(option.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-base font-bold text-cosmeto-charcoal group-hover:text-cosmeto-greenDark transition">
                        {option.flag} {option.label}
                      </span>
                      <span className="block text-xs text-cosmeto-body mt-0.5">
                        {option.subtitle}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-cosmeto-taupe group-hover:text-cosmeto-green shrink-0 transition" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 5: 0.8s CALCULATING ANIMATION */}
          {step === 5 && (
            <section className="rounded-3xl bg-white border-2 border-cosmeto-green/50 p-10 sm:p-14 shadow-xl text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-cosmeto-green/15 text-cosmeto-green flex items-center justify-center mx-auto">
                <Loader2 className="w-9 h-9 animate-spin" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-cosmeto-charcoal">
                  Calculating your personalized Antalya package...
                </h2>
                <p className="text-xs sm:text-sm text-cosmeto-teal font-semibold">
                  Matching accredited hospital rates & specialist availability
                </p>
              </div>
            </section>
          )}

          {/* STEP 6: HIGH-CONVERTING RESULTS SCREEN & WHATSAPP CTA */}
          {step === 6 && (
            <section className="rounded-3xl bg-white border-2 border-cosmeto-green shadow-2xl overflow-hidden">
              {/* Luxury Dark Clinical Price Header */}
              <div className="bg-gradient-to-br from-cosmeto-charcoal via-[#1D353A] to-cosmeto-tealDark text-white p-6 sm:p-8 text-center space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cosmeto-green/25 border border-cosmeto-green/60 text-cosmeto-sand text-xs font-extrabold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-cosmeto-green" />
                  <span>Your Personalized Antalya Estimate</span>
                </span>

                <p className="text-sm sm:text-base text-cosmeto-ice font-semibold">
                  {treatmentName}
                </p>

                <div className="text-4xl sm:text-5xl font-extrabold text-cosmeto-green tracking-tight py-1">
                  {priceRange}
                </div>

                <p className="text-xs text-white/80 max-w-md mx-auto">
                  Estimated range based on your selections. Send your details on
                  WhatsApp for an exact doctor-approved quote.
                </p>
              </div>

              {/* Body: Package Inclusions + Summary + Prominent Green WhatsApp CTA */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Summary Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-cosmeto-sandLight border border-cosmeto-sandBorder">
                    <span className="block text-[10px] uppercase tracking-wider text-cosmeto-teal font-bold">
                      Timeline
                    </span>
                    <span className="font-bold text-cosmeto-charcoal">
                      {selectedTimeline}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-cosmeto-sandLight border border-cosmeto-sandBorder">
                    <span className="block text-[10px] uppercase tracking-wider text-cosmeto-teal font-bold">
                      Package
                    </span>
                    <span className="font-bold text-cosmeto-charcoal">
                      {selectedPackage.includes("All-Inclusive")
                        ? "All-Inclusive VIP"
                        : "Medical Only"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-cosmeto-sandLight border border-cosmeto-sandBorder">
                    <span className="block text-[10px] uppercase tracking-wider text-cosmeto-teal font-bold">
                      Traveling From
                    </span>
                    <span className="font-bold text-cosmeto-charcoal">
                      {selectedRegion}
                    </span>
                  </div>
                </div>

                {/* Package Inclusions Checklist */}
                <div className="rounded-2xl bg-cosmeto-sandLight/80 border border-cosmeto-sandBorder p-5 space-y-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-cosmeto-teal">
                    Included in Your Antalya Care Plan:
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PACKAGE_INCLUSIONS.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-bold text-cosmeto-charcoal"
                      >
                        <CheckCircle2 className="w-5 h-5 text-cosmeto-green shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Green WhatsApp Conversion CTA */}
                <div className="space-y-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick({
                        source: "pricecalculator_funnel_result_cta",
                        topic: `${treatmentName} | ${selectedTimeline} | ${selectedPackage} | ${selectedRegion}`,
                        city: "antalya",
                        locale: "en",
                      })
                    }
                    className="whatsapp-sticky-pulse w-full py-4 sm:py-5 px-6 rounded-2xl bg-[#25D366] hover:bg-cosmeto-green text-white font-extrabold text-base sm:text-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-0.5 flex items-center justify-center gap-3 text-center"
                  >
                    <MessageCircle className="w-6 h-6 shrink-0" />
                    <span>Get Exact Quote on WhatsApp</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </a>

                  <p className="text-center text-xs sm:text-sm font-semibold text-cosmeto-teal">
                    Free doctor assessment • No obligation • Average reply time:
                    30 mins
                  </p>
                </div>

                {/* Subtle Back / Recalculate Actions */}
                <div className="pt-4 border-t border-cosmeto-sandBorder flex items-center justify-between text-xs font-bold">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-cosmeto-body hover:text-cosmeto-teal transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Edit Last Step</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 text-cosmeto-teal hover:text-cosmeto-green transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Start Over</span>
                  </button>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
