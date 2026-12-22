"use client";
import { useEffect, useRef } from "react";
import { FlaskConical, ListFilter, ChevronRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function WaterNextStep({
  hasProducts,
}: {
  hasProducts: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        trackEvent("water_guide_view", {
          version: "direct_v2",
          has_products: hasProducts,
        });
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasProducts]);

  const actions = [
    {
      label: "Test my tap water",
      detail: "Find a certified lab and see what testing costs.",
      href: "/labs",
      key: "labs",
      Icon: FlaskConical,
    },
    {
      label: hasProducts ? "See filter options" : "Compare water filters",
      detail: hasProducts
        ? "See models related to this report and check prices."
        : "Learn what different filters can reduce and what to check before buying.",
      href: hasProducts ? "#kind-recommendations" : "/treatment",
      key: hasProducts ? "products" : "guide",
      Icon: ListFilter,
    },
  ];
  return (
    <section
      id="home-water"
      aria-labelledby="home-water-title"
      ref={root}
      className="scroll-mt-24 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6"
    >
      <h2
        id="home-water-title"
        className="font-display text-2xl leading-tight text-slate-950"
      >
        Testing your water or choosing a filter?
      </h2>
      <p className="mt-2 text-base text-slate-700">
        This report covers the public water system. A tap test tells you what’s
        in your own sample.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {actions.map(({ key, href, Icon, label, detail }) => (
          <a
            key={key}
            href={href}
            onClick={() =>
              trackEvent("water_guide_action", {
                path: key,
                version: "direct_v2",
                has_products: hasProducts,
              })
            }
            className="group flex items-start gap-3 rounded-xl border border-teal-200 bg-white p-4 shadow-sm transition hover:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-800"
          >
            <Icon
              aria-hidden="true"
              size={22}
              className="mt-0.5 shrink-0 text-teal-800"
            />
            <span className="grow">
              <strong className="block text-base text-teal-900 group-hover:underline">
                {label}
              </strong>
              <span className="mt-1 block text-sm leading-5 text-slate-700">
                {detail}
              </span>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="mt-1 shrink-0 text-teal-800"
              size={18}
            />
          </a>
        ))}
      </div>
      {hasProducts && (
        <p className="mt-3 text-sm text-slate-700">
          We may earn a commission on filter purchases. A detection alone
          doesn’t mean you need a filter.
        </p>
      )}
    </section>
  );
}
