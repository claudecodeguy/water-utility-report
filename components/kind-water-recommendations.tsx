import WaterNextStep from "@/components/water-next-step";
import ZipOutcome from "@/components/zip-outcome";
import { KIND_WATER_AFFILIATE_ENABLED } from "@/lib/affiliate/kind/kind-products";
import {
  getKindRecommendations,
  type KindRecommendationContext,
} from "@/lib/affiliate/kind/kind-recommendations";
import KindWaterProductCard from "@/components/kind-water-product-card";

interface Props {
  context: KindRecommendationContext;
  mode?: "guide" | "products" | "both";
}

export default function KindWaterRecommendations({
  context,
  mode = "both",
}: Props) {
  const recommendations = getKindRecommendations(
    context,
    KIND_WATER_AFFILIATE_ENABLED,
  );
  const guide =
    context.pageType === "utility-report" && mode !== "products" ? (
      <>
        <ZipOutcome outcome="utility" />
        <WaterNextStep
          key={context.pageIdentifier}
          hasProducts={recommendations.length > 0}
        />
      </>
    ) : null;
  if (mode === "guide" || !recommendations.length) return guide;

  return (
    <>
      {guide}
      <section
        id="kind-recommendations"
        aria-labelledby="kind-recommendations-heading"
        className="scroll-mt-24 space-y-4"
      >
        <div>
          <h2
            id="kind-recommendations-heading"
            className="mb-2 font-display text-2xl text-foreground"
          >
            Water filters to compare
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Check each model’s certification for the specific substance you want
            to reduce. We may earn a commission if you buy through these links.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {recommendations.map((item) => (
            <KindWaterProductCard
              key={item.product.key}
              recommendation={item}
            />
          ))}
        </div>
      </section>
    </>
  );
}
