import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { pricing } from "@/lib/site-data";
import { buildTloraPageMetadata } from "@/lib/tlora-metadata";
import { getPublishedTloraPageMeta, getPublishedTloraSection } from "@/repositories/tlora/cms-repository";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getPublishedTloraPageMeta("pricing");
  return buildTloraPageMetadata(meta, "/bang-gia", { title: "Bảng giá chụp ảnh concept", description: "Chọn gói chụp phù hợp với số concept, thời lượng và số ảnh mong muốn." });
}

export const dynamic = "force-dynamic";

export default async function PricingPage() {
  const content = await getPublishedTloraSection("home", "services");
  const text = (key: string, fallback: string) => {
    const values = content.text as Record<string, unknown> | undefined;
    return typeof values?.[key] === "string" ? String(values[key]) : fallback;
  };
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <header className="mx-auto max-w-4xl text-center">
        <p className="home-eyebrow">Bảng giá dịch vụ</p>
        <h1 data-cms-section="services" data-cms-field="text.pricingPage.title" className="mt-4 text-3xl font-black tracking-tight text-[#f8f5ee] sm:text-5xl md:text-6xl">
          {text("pricingPage.title", "Chọn gói chụp vừa đủ cho câu chuyện của bạn")}
        </h1>
        <p data-cms-section="services" data-cms-field="text.pricingPage.description" className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#cbc0b0] sm:mt-5 sm:text-base">
          {text("pricingPage.description", "Mỗi gói đều ghi rõ số concept, thời lượng và số ảnh nhận được để bạn dễ chọn theo mong muốn và ngân sách.")}
        </p>
      </header>
      <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:mt-14 md:grid-cols-3 lg:gap-6">
        {pricing.map((plan, index) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
              plan.highlighted
                ? "border-[#d8b766]/65 bg-[#1c1813] text-[#f8f5ee] shadow-[0_24px_60px_rgba(0,0,0,.55)] ring-1 ring-[#d8b766]/25 md:-translate-y-1.5"
                : "border-[#2a2722] bg-[#101115] text-[#f8f5ee] shadow-[0_16px_40px_rgba(0,0,0,.3)] hover:border-white/20"
            }`}
          >
            {plan.highlighted && (
              <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#d8b766]/40 bg-[#d8b766]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[.12em] text-[#f3d88e]">
                <Sparkles size={12} aria-hidden="true" /> Phổ biến nhất
              </span>
            )}
            <h2 data-cms-section="services" data-cms-field={`text.pricingPage.${index}.name`} className="text-xl font-extrabold text-[#f8f5ee]">
              {text(`pricingPage.${index}.name`, plan.name)}
            </h2>
            <p data-cms-section="services" data-cms-field={`text.pricingPage.${index}.description`} className="mt-2 text-sm leading-6 text-[#cbc0b0]">
              {text(`pricingPage.${index}.description`, plan.description)}
            </p>
            <div className="mt-6 border-y border-white/10 py-5">
              <p data-cms-section="services" data-cms-field={`text.pricingPage.${index}.price`} className={`text-3xl font-black tracking-tight sm:text-4xl ${plan.highlighted ? "text-[#f3d88e]" : "text-[#f8f5ee]"}`}>
                {text(`pricingPage.${index}.price`, plan.price)}
              </p>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-[#cbc0b0]">
              {plan.features.map((feature, featureIndex) => (
                <li key={feature} className="flex items-start gap-2.5 leading-6">
                  <CheckCircle2 size={17} className={`mt-0.5 shrink-0 ${plan.highlighted ? "text-[#d8b766]" : "text-[#34d399]"}`} aria-hidden="true" />
                  <span data-cms-section="services" data-cms-field={`text.pricingPage.${index}.feature.${featureIndex}`}>{text(`pricingPage.${index}.feature.${featureIndex}`, feature)}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/album-concept"
              className={`mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold transition active:scale-[.98] ${
                plan.highlighted
                  ? "bg-[#d8b766] text-[#07080a] hover:bg-[#f3d88e]"
                  : "border border-white/15 bg-white/[.04] text-[#f8f5ee] hover:border-[#d8b766]/50 hover:text-[#f3d88e]"
              }`}
            >
              Xem concept & đặt lịch <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
