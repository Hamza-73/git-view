import React from "react";
import { Button } from "../ui/button";
import { Rocket, Sparkles } from "lucide-react";

export default function CallToAction() {
  return (
    <>
      <section>
        <div className="container mx-auto py-20 m:py-28 text-center">
          <div className="inline-block p-6 bg-purple-700/40 rounded-full mb-8 shadow-lg">
            <Rocket className="w-16 h-16 text-purple-700 transform transition-transform duration-500 hover:scale-110" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-white">
            Turn Your GitHub Contributions into a Visual Story with{" "}
            <span className="text-purple-700">GitView</span>
          </h2>
          <p className="text-white mb-8 max-w-4xl mx-auto">
            GitView helps developers like you transform raw contribution data
            into beautiful, interactive visuals. Whether you're building a
            portfolio or tracking your growth, GitView is your personal GitHub
            spotlight.
          </p>
          <Button
            href="/signup"
            className="cursor-pointer bg-purple-600 text-white px-3 py-5 rounded hover:bg-purple-700  transition-colors"
          >
            Get Started for free
            <Sparkles/>
          </Button>
        </div>
      </section>
    </>
  );
}
