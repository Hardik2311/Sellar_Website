import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import {
  BASIC_FEATURES,
  CATALOGUE_FEATURES,
  PRO_FEATURES,
} from "./PricingFeature";

const Pricing = () => {
  const [activeService, setActiveService] = useState("pos");

  const posFeatures = [...new Set([...BASIC_FEATURES, ...PRO_FEATURES])].map(
    (f) => ({
      name: f,
      basic: BASIC_FEATURES.includes(f),
      pro: PRO_FEATURES.includes(f),
    }),
  );

  const bothFeatures = [
    ...new Set([...PRO_FEATURES, ...CATALOGUE_FEATURES]),
  ].map((f) => ({
    name: f,
    pro: true,
  }));

  const catalogueFeatures = CATALOGUE_FEATURES.map((f) => ({
    name: f,
    pro: true,
  }));

  const currentFeatures =
    activeService === "pos"
      ? posFeatures
      : activeService === "catalogue"
        ? catalogueFeatures
        : bothFeatures;
  const pricing = {
    pos: {
      basic: {
        yearly: "999",
        originalYearly: "1,999",
        yearlySaving: "1,000",
        threeYear: "2,499",
        originalThreeYear: "2,997",
        threeYearSaving: "497",
        monthly: "83",
        threeYearMonthly: "69",
      },
      pro: {
        yearly: "2,999",
        originalYearly: "3,999",
        yearlySaving: "1,000",
        threeYear: "4,999",
        originalThreeYear: "8,997",
        threeYearSaving: "3,998",
        monthly: "250",
        threeYearMonthly: "139",
      },
    },
    catalogue: {
      pro: {
        yearly: "3,999",
        originalYearly: "7,999",
        yearlySaving: "3,000",
        threeYear: "7,999",
        originalThreeYear: "14,997",
        threeYearSaving: "6,998",
        monthly: "417",
        threeYearMonthly: "222",
      },
    },
    both: {
      pro: {
        yearly: "4,999",
        originalYearly: "12,999",
        yearlySaving: "5,000",
        threeYear: "9,999",
        originalThreeYear: "23,997",
        threeYearSaving: "13,998",
        monthly: "667",
        threeYearMonthly: "278",
      },
    },
  };

  const theme = {
    pos: {
      accent: "text-[#007EA7]",
      button: "bg-[#007EA7] text-white shadow-lg shadow-cyan-500/20",
      hover: "hover:text-[#007EA7] hover:bg-cyan-50",
      badge: "bg-[#007EA7] text-white",
      softBg: "bg-cyan-50/40",
      rowBg: "bg-cyan-50/20",
    },
    catalogue: {
      accent: "text-[#F97316]",
      button: "bg-[#F97316] text-white shadow-lg shadow-orange-500/20",
      hover: "hover:text-[#F97316] hover:bg-orange-50",
      badge: "bg-[#F97316] text-white",
      softBg: "bg-orange-50/40",
      rowBg: "bg-orange-50/20",
    },
    both: {
      accent: "text-[#7B3AED]",
      button:
        "bg-[#ECE5FE] text-[#7B3AED] border border-[#7B3AED] shadow-lg shadow-purple-500/10",
      hover: "hover:text-[#7B3AED] hover:bg-purple-50",
      badge: "bg-[#7B3AED] text-white",
      softBg: "bg-[#ECE5FE]",
      rowBg: "bg-purple-50/50",
    },
  };

  const activeTheme = theme[activeService];

  const renderPlanCard = (plan, badge = "") => (
    <div className="h-full min-w-0 p-3 sm:p-4 md:p-6 flex flex-col items-center text-center">
      <div className="h-7 md:h-8 mb-2 flex items-center justify-center">
        {badge ? (
          <span
            className={`px-3 py-1 rounded-full text-[9px] md:text-xs font-black uppercase tracking-wide whitespace-nowrap ${
              activeTheme.badge
            }`}
          >
            {badge}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="invisible px-3 py-1 text-[9px] md:text-xs"
          >
            Recommended
          </span>
        )}
      </div>

      <span className="text-xs md:text-base font-extrabold text-slate-800 mb-3 min-h-5 flex items-center justify-center">
        {plan.name}
      </span>

      {/* 1 Year Plan */}
      <div className="w-full min-h-[70px] md:min-h-[180px] mb-4 flex flex-col items-center">
        <span className="text-[9px] md:text-xs text-slate-500 line-through">
          ₹{plan.originalYearly}
        </span>

        <h3 className="text-2xl md:text-4xl font-black text-slate-900">
          ₹{plan.yearly}
        </h3>

        <p className="text-[10px] md:text-sm text-slate-500 mt-1">
          per year · about ₹{plan.monthly} a month
        </p>

        <span className="inline-block mt-2 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[9px] md:text-xs font-bold">
          Save ₹{plan.yearlySaving}
        </span>

        <p className="mt-3 text-[10px] md:text-xs font-semibold text-slate-500">
          1-year subscription
        </p>
      </div>

      {/* 3 Years Highlighted Plan */}
      <div className="w-full mt-auto rounded-xl bg-[#0F172A] p-3 md:p-4 text-left text-white">
        <div className="flex justify-between items-center gap-1 mb-3">
          <span className="text-[9px] md:text-xs font-extrabold tracking-wider text-slate-300">
            3 YEARS
          </span>

          <span
            className={`px-2 py-1 rounded-full text-[8px] md:text-[10px] font-black whitespace-nowrap ${
              activeTheme.badge
            }`}
          >
            SAVE ₹{plan.threeYearSaving}
          </span>
        </div>

        <p className="text-[10px] md:text-sm text-slate-400 line-through">
          ₹{plan.originalThreeYear} if paid yearly
        </p>

        <h3 className="text-2xl md:text-4xl font-black mt-1">
          ₹{plan.threeYear}
        </h3>

        <p className="text-[10px] md:text-sm text-slate-300 mt-1">
          About ₹{plan.threeYearMonthly} a month
        </p>

        <p className="mt-4 text-center text-[10px] md:text-xs font-bold text-slate-300">
          Best value · 3-year plan
        </p>
      </div>
    </div>
  );

  return (
    <section
      id="pricing"
      className="relative py-8 px-4 md:px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-violet-50/70 to-sky-50"
    >
      {/* Ambient Background */}
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-200/30 blur-3xl pointer-events-none" />

      <div className="absolute bottom-[-150px] right-[-100px] w-[450px] h-[450px] rounded-full bg-sky-200/30 blur-3xl pointer-events-none" />

      <div className="absolute top-1/2 left-[-180px] w-[350px] h-[350px] rounded-full bg-purple-100/40 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center px-4 py-1.5 mb-4 rounded-full bg-white/80 backdrop-blur border border-violet-200 text-violet-600 text-xs md:text-sm font-bold tracking-widest uppercase shadow-sm">
            Flexible Pricing
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-[#00171f] leading-tight">
            Simple, <span className="text-[#007EA7]">Transparent</span> Pricing
          </h2>

          <p className="max-w-xl mx-auto mt-4 text-sm md:text-base text-slate-500 leading-relaxed">
            Choose the right Sellar solution for your business and get all the
            tools you need to grow.
          </p>

          {/* Service Tabs */}
          <div className="mt-7 grid w-full grid-cols-3 sm:inline-flex sm:w-auto max-w-full p-1.5 rounded-2xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_12px_35px_rgba(76,29,149,0.10)]">
            <button
              onClick={() => setActiveService("pos")}
              className={`sm:whitespace-nowrap px-1.5 sm:px-4 md:px-6 py-2.5 rounded-xl text-xs leading-tight md:text-sm font-bold transition-all duration-300 ${
                activeService === "pos"
                  ? theme.pos.button
                  : `text-slate-500 ${theme.pos.hover}`
              }`}
            >
              POSI - Billing
            </button>

            <button
              onClick={() => setActiveService("catalogue")}
              className={`sm:whitespace-nowrap px-1.5 sm:px-4 md:px-6 py-2.5 rounded-xl text-xs leading-tight md:text-sm font-bold transition-all duration-300 ${
                activeService === "catalogue"
                  ? theme.catalogue.button
                  : `text-slate-500 ${theme.catalogue.hover}`
              }`}
            >
              CATALOG - Digital Store
            </button>

            <button
              onClick={() => setActiveService("both")}
              className={`sm:whitespace-nowrap px-1.5 sm:px-4 md:px-6 py-2.5 rounded-xl text-xs leading-tight md:text-sm font-bold transition-all duration-300 ${
                activeService === "both"
                  ? theme.both.button
                  : `text-slate-500 ${theme.both.hover}`
              }`}
            >
              Enterprise - Both
            </button>
          </div>
        </div>

        {/* Pricing Table */}
        <div className="relative bg-white/80 backdrop-blur-xl border border-white/80 rounded-2xl md:rounded-[2rem] shadow-[0_25px_70px_rgba(76,29,149,0.12)] overflow-hidden">
          {/* Top Accent */}
          <div
            className={`h-1.5 w-full ${
              activeService === "pos"
                ? "bg-[#007EA7]"
                : activeService === "catalogue"
                  ? "bg-[#F97316]"
                  : "bg-[#7B3AED]"
            }`}
          />

          {/* Table Header */}
          <div
            className={`grid ${
              activeService === "both" || activeService === "catalogue"
                ? "grid-cols-1 md:grid-cols-[2.2fr_1fr]"
                : "grid-cols-2 md:grid-cols-[2.2fr_1fr_1fr]"
            } bg-gradient-to-r from-white via-violet-50/60 to-sky-50/60 border-b border-slate-200/70 sticky top-0 z-20 items-stretch`}
          >
            {/* Feature Header */}
            <div className="hidden md:flex p-4 md:p-10 border-r border-slate-200/70 flex-col justify-center">
              <span className="text-[10px] md:text-xs font-extrabold text-slate-400 tracking-[0.15em] uppercase mb-2">
                Compare Features
              </span>

              <h3
                className={`text-xl md:text-3xl font-black tracking-tight ${activeTheme.accent}`}
              >
                {activeService === "pos"
                  ? "POSI"
                  : activeService === "catalogue"
                    ? "Catalog"
                    : "Enterprise"}
              </h3>
            </div>

            {/* POS Basic Plan */}
            {activeService === "pos" && (
              <div className="min-w-0 h-full border-r border-slate-200/70">
                {renderPlanCard({
                  name: "POS Basic",
                  ...pricing.pos.basic,
                })}
              </div>
            )}

            {/* POS Pro / Catalogue Premium / Enterprise */}
            <div className={`${activeTheme.softBg} min-w-0 h-full`}>
              {renderPlanCard(
                {
                  name:
                    activeService === "pos"
                      ? "POS Pro"
                      : activeService === "catalogue"
                        ? "Premium"
                        : "Enterprise",
                  ...(activeService === "pos"
                    ? pricing.pos.pro
                    : activeService === "catalogue"
                      ? pricing.catalogue.pro
                      : pricing.both.pro),
                },
                activeService === "catalogue" || activeService === "both"
                  ? "Best Seller"
                  : "Recommended"
              )}
            </div>
          </div>

          {/* Table Body */}
          <div className="max-h-[500px] md:max-h-[600px] overflow-y-auto">
            {currentFeatures.map((f, i) => (
              <div
                key={i}
                className={`grid ${
                  activeService === "both" || activeService === "catalogue"
                    ? "grid-cols-[1.5fr_1fr] md:grid-cols-[2.2fr_1fr]"
                    : "grid-cols-[1.5fr_1fr_1fr] md:grid-cols-[2.2fr_1fr_1fr]"
                } border-b border-slate-100/80 last:border-0 hover:bg-violet-50/40 transition-colors duration-200`}
              >
                {/* Feature Name */}
                <div className="p-3.5 md:p-6 text-[12px] md:text-[15px] font-semibold text-slate-700 border-r border-slate-100 flex items-center leading-tight">
                  {f.name}
                </div>

                {/* Basic Availability */}
                {activeService === "pos" && (
                  <div className="p-3 md:p-4 flex justify-center items-center border-r border-slate-100">
                    {f.basic ? (
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-sm md:text-base font-bold flex items-center justify-center">
                        ✓
                      </span>
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-red-50 text-red-400 text-sm md:text-base font-bold flex items-center justify-center">
                        ×
                      </span>
                    )}
                  </div>
                )}

                {/* Pro Availability */}
                <div
                  className={`p-3 md:p-4 flex justify-center items-center ${activeTheme.rowBg}`}
                >
                  {f.pro ? (
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-sm md:text-base font-bold flex items-center justify-center">
                      ✓
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-red-50 text-red-400 text-sm md:text-base font-bold flex items-center justify-center">
                      ×
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 px-2">
          <span className="italic text-slate-500 text-xs md:text-sm font-medium">
            All prices exclude GST.
          </span>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
