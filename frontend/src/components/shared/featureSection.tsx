import { featuresData } from "@/data/features";
import { FeatureCard } from "./featuresCard";

export const FeaturesSection = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {featuresData.map((feature) => {
        const Icon = feature.icon;

        return (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            icon={<Icon />}
          />
        );
      })}
    </div>
  );
};
