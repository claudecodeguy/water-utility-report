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
}

export default function KindWaterRecommendations({ context }: Props) {
  const recommendations = getKindRecommendations(
    context,
    KIND_WATER_AFFILIATE_ENABLED,
  );
  const guide =
    context.pageType === "utility-report" ? (
      <>
        <ZipOutcome outcome="utility" />
        <WaterNextStep
          key={context.pageIdentifier}
          categories={recommendations.map((item) => item.product.category)}
        />
      </>
    ) : null;
  if (!recommendations.length) return guide;

  return (
    <>
      {guide}
      <section
        id="kind-recommendations"
        aria-labelledby="kind-recommendations-heading"
        className="space-y-4"
      >
        <div>
          <h2
            id="kind-recommendations-heading"
            className="mb-2 font-display text-2xl text-foreground"
          >
            Products to research
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            These options relate to the utility records above. A detection alone
            does not establish a need for treatment at your tap. Check each
            model’s certification for the specific substance before buying.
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
        <p className="text-xs leading-relaxed text-muted-foreground">
          Affiliate disclosure: Water Utility Report may earn a commission if
          you purchase through these links. This does not affect the
          water-quality data or the treatment matching shown on this page.
        </p>
      </section>
    </>
  );
}
