"use client";

import { Button } from "@/components/ui/button";
import {
  GitBranch,
  Users,
  Sparkles,
  Target,
  Heart,
  Github,
  ArrowRight,
  Code,
  BarChart3,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  MoveRight,
  Code2,
} from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  const features = [
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description:
        "Track your pull requests, contributions, and repository metrics with detailed visualizations and insights.",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Insights",
      description:
        "Get intelligent summaries of your contributions and personalized recommendations for improvement.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description:
        "Your data stays secure with GitHub OAuth. We only access what you explicitly authorize.",
    },
    {
      icon: Globe,
      title: "Beautiful Profiles",
      description:
        "Showcase your coding journey with stunning, shareable developer profiles that highlight your best work.",
    },
    {
      icon: TrendingUp,
      title: "Growth Tracking",
      description:
        "Monitor your development progress over time with activity charts and contribution patterns.",
    },
    {
      icon: Zap,
      title: "Real-time Data",
      description:
        "All metrics are live and synced with your GitHub activity for the most up-to-date information.",
    },
  ];

  const stats = [
    { label: "GitHub Integrations", value: "Seamless" },
    { label: "Data Security", value: "Enterprise-grade" },
    { label: "Profile Updates", value: "Real-time" },
    { label: "Supported Repositories", value: "Unlimited" },
  ];

  const technologies = [
    "Next.js",
    "Tailwind CSS",
    "Github API",
    "NextAuth.js",
    "Lucide Icons",
    "Shadcn/ui",
    "React",
  ];

  return (
    <div className="min-h-screen text-white bg-black">
      <section className="relative py-20 px-4">
        <div className="text-center container mx-auto max-w-4xl">
          <div className="space-y-6 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-6 border border-purple-800/40">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-sm">About GitView</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold">
              Elevating Developer <span className="text-purple-500">Storytelling</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              GitView transforms your GitHub activity into compelling visual narratives, helping developers showcase their journey and achievements with style.
            </p>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="cursor-pointer bg-purple-700 hover:bg-purple-600 text-white py-6 px-8 rounded-xl font-bold"
              size="lg"
              onClick={() => router.push("/dashboard")}
            >
              Get Started <MoveRight className="ml-2" />
            </Button>
            <Button
              className="cursor-pointer bg-gray-900 hover:bg-gray-800 text-white border border-gray-800 py-6 px-8 rounded-xl font-bold"
              size="lg"
              onClick={() => router.push("/search")}
            >
              <Github className="mr-2" /> Explore Profiles
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="text-center container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-4 max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full mb-4 border border-green-500/20">
                <Target className="h-4 w-4 text-green-400" />{" "}
                <span className="text-xs text-green-400 font-semibold">Our Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Empowering Developers to Tell Their Story
              </h2>
              <div className="mt-3 space-y-3 text-gray-300 text-base">
                <p>
                  Every commit, pull request, and contribution tells a story. GitView believes that developers deserve beautiful, comprehensive profiles that truly reflect their skills, growth, and impact in the coding community.
                </p>
                <p>
                  We are building the future of developer analytics—where data meets design, and code comes alive.
                </p>
                <p className="mt-6 inline-flex gap-2 items-center text-sm text-purple-400">
                  <Heart className="w-4 h-4 fill-purple-400" /> Made with love for the developer community
                </p>
              </div>
            </div>
            <div>
              <Card className="bg-gray-900/60 border border-gray-800 text-white shadow-xl">
                <CardHeader className="inline-flex items-center gap-4">
                  <Code2 className="text-purple-500 w-6 h-6" />
                  <CardTitle className="text-xl">Platform Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-purple-400 mb-1">
                          {stat.value}
                        </div>
                        <div className="text-xs text-gray-400">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="text-center container mx-auto max-w-6xl">
          <div className="space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-4 border border-purple-800/40">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-sm">Features</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold">
              Everything You Need to Shine
            </h2>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              Comprehensive tools and insights to create the perfect developer portfolio.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gray-900/60 rounded-xl border border-gray-800 text-white hover:border-purple-500/50 transition-colors text-left"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-950 text-purple-400 rounded-lg border border-purple-800/40">
                      <feature.icon className="w-5 h-5" />
                    </div>
                    <CardTitle className="text-base font-semibold">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-gray-400 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4">
        <div className="text-center container mx-auto max-w-4xl">
          <div className="space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-4 border border-purple-800/40">
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className="text-sm">Technology</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Built with Modern Technologies
            </h2>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              GitView is crafted using cutting-edge web technologies to ensure performance, security, and an exceptional user experience.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {technologies.map((elm, index) => (
              <Badge
                key={index}
                className="bg-purple-950 text-purple-300 border border-purple-800/50 py-2 px-5 rounded-full text-xs font-semibold"
              >
                {elm}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
