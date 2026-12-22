"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { KindProduct } from "@/lib/affiliate/kind/kind-products";
import { trackEvent } from "@/lib/analytics";
import TrackedAnchor from "@/components/tracked-anchor";

export default function FilterExamples({
  products,
}: {
  products: KindProduct[];
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const product = products.find(
              (p) => p.key === entry.target.getAttribute("data-product"),
            );
            if (product)
              trackEvent("kind_affiliate_impression", {
                product_key: product.key,
                product_model: product.model,
                placement: "filter_examples",
                page_type: "treatment",
              });
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.25 },
    );
    el.querySelectorAll("[data-product]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [products]);
  if (!products.length) return null;
  return (
    <section ref={root} className="mb-10">
      <h2 className="font-display text-2xl">One tap or the whole house?</h2>
      <p className="mt-2 max-w-3xl">
        These are examples, not a recommendation for your home. Check the
        model’s certification for the specific substance you want to reduce and
        compare replacement filter costs.
      </p>
      <p className="my-3 text-sm text-muted-foreground">
        We may earn a commission if you buy through these Kind Water links.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <article
            key={p.key}
            data-product={p.key}
            className="flex items-center gap-4 rounded-xl border border-border p-4"
          >
            <Image
              src={p.image}
              alt=""
              width={100}
              height={100}
              unoptimized
              className="h-20 w-20 object-contain sm:h-24 sm:w-24"
            />
            <div>
              <h3 className="font-semibold">
                {p.key === "pro-ro"
                  ? "Under the kitchen sink"
                  : "At the main water line"}
              </h3>
              <p className="my-2 text-sm">
                {p.title} ({p.model})
              </p>
              <TrackedAnchor
                href={p.affiliateUrl}
                rel="sponsored nofollow noopener noreferrer"
                target="_blank"
                eventName="kind_affiliate_click"
                eventParams={{
                  product_key: p.key,
                  product_model: p.model,
                  placement: "filter_examples",
                  page_type: "treatment",
                  destination: "kindwater",
                }}
                className="inline-block rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-900"
              >
                Check price at Kind Water
              </TrackedAnchor>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
