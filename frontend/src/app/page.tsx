// import Image from "next/image";

import { FeaturesSection } from "@/components/shared/featureSection";

// import FeatureCard from "@/components/shared/featuresCard";
// import { Pencil } from "lucide-react";

// import Link from "next/link";

export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black px-10">
      <h1 className="text-center text-2xl mt-10">Nextjs and ShadCN Blog App</h1>
      <FeaturesSection />
    </div>
  );
}
