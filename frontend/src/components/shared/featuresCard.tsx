import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

export const FeatureCard = ({
  title,
  description,
  icon,
  className = "",
}: FeatureCardProps) => {
  return (
    <div
      className={`border rounded-xl p-6 shadow-md hover:shadow-lg transition ${className}`}
    >
      <div className="mb-4 text-3xl">{icon}</div>

      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-600">{description}</p>
    </div>
  );
};
