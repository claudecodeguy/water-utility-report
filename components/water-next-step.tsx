"use client";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { KindProductCategory } from "@/lib/affiliate/kind/kind-products";

export default function WaterNextStep({
  categories,
}: {
  categories: KindProductCategory[];
}) {
  const [goal, setGoal] = useState("");
  const [home, setHome] = useState("");
  const [answer, setAnswer] = useState(false);
  const root = useRef<HTMLElement>(null);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        trackEvent("water_guide_view");
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const match =
    home !== "well" &&
    ((goal === "tap" && categories.includes("drinking-water")) ||
      (goal === "house" && home === "owner" && categories.includes("city")));
  const link = match ? "#kind-recommendations" : "/labs";
  const controls =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-base text-slate-900";
  return (
    <section
      ref={root}
      className="rounded-2xl border border-teal-200 bg-teal-50 p-5 text-slate-900"
    >
      <h2 className="font-display text-2xl">
        What’s the next step for your home?
      </h2>
      <p className="mt-2">
        This report covers a public water system. Your tap can differ.
      </p>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setAnswer(true);
          trackEvent("water_guide_complete", {
            path: match ? "products" : "labs",
          });
          requestAnimationFrame(() => result.current?.focus());
        }}
      >
        <label className="block font-medium">
          Water source and housing
          <select
            className={controls}
            required
            value={home}
            onChange={(e) => {
              setHome(e.target.value);
              setAnswer(false);
            }}
          >
            <option value="">Choose your situation</option>
            <option value="owner">Public water, I own</option>
            <option value="rent">Public water, I rent</option>
            <option value="well">Private well or unsure</option>
          </select>
        </label>
        <label className="block font-medium">
          What do you want to do?
          <select
            required
            className={controls}
            value={goal}
            onChange={(e) => {
              setGoal(e.target.value);
              setAnswer(false);
            }}
          >
            <option value="">Choose a goal</option>
            <option value="test">Test my tap water</option>
            <option value="tap">Compare drinking water filters</option>
            <option value="house">Explore whole-home treatment</option>
          </select>
        </label>
        <button
          type="submit"
          className="rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white"
        >
          Show my next step
        </button>
      </form>
      {answer && (
        <div
          tabIndex={-1}
          ref={result}
          className="mt-4 rounded-xl bg-white p-4"
          role="status"
        >
          <p>
            {home === "well"
              ? "Confirm your water source first. A public utility report cannot describe a private well. "
              : home === "rent"
                ? "Check with your landlord before changing plumbing. "
                : ""}
            {match
              ? "Confirm what you need to reduce and compare the exact model’s certified claims, installation requirements and replacement costs. We may earn a commission from product links."
              : goal === "test"
                ? "Ask a certified laboratory which tests and sampling instructions fit your concern."
                : "We can’t match a product to this situation from this report alone. Start by identifying what is present at your tap."}
          </p>
          <a
            className="mt-3 inline-block font-semibold text-teal-800 underline"
            href={link}
            onClick={() =>
              trackEvent("water_guide_action", {
                path: match ? "products" : "labs",
              })
            }
          >
            {match ? "Review product options" : "Find a certified lab"}
          </a>
        </div>
      )}
    </section>
  );
}
