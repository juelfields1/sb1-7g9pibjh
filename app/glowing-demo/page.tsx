"use client";

import { GlowingEffectDemo } from "@/components/ui/glowing-effect-demo";

export default function GlowingDemoPage() {
  return (
    <div className="pt-20">
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Glowing Effect Demo
            </h1>
            <p className="text-xl text-gray-300">
              Interactive cards with mouse-following glow effects
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <GlowingEffectDemo />
          </div>
        </div>
      </section>
    </div>
  );
}