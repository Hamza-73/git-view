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

export default function AboutPage() {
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

  const team = [
    {
      name: "GitShowcase Team",
      role: "Developers & Designers",
      description:
        "Passionate about making developer portfolios beautiful and meaningful.",
    },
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
    <>
      <div className="min-h-screen text-white">
        <section className="relative py-20 px-4">
          <div className="text-center container mx-auto max-w-4xl">
            <div className="space-y-6 mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-sm">About GitView</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold">
                Elevating Developer{" "}
                <span className="text-purple-600">Storytelling</span>
              </h2>
              <p className="ext-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                GitShowcase transforms your GitHub activity into compelling
                visual narratives, helping developers showcase their journey and
                achievements with style.
              </p>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className={
                  "cursor-pointer bg-purple-800 hover:bg-purple-700 text-white py-6"
                }
                size={"lg"}
              >
                Get Started <MoveRight className="ml-2" />
              </Button>
              <Button
                className={
                  "cursor-pointer bg-purple-800 hover:bg-purple-700 text-white py-6"
                }
                size={"lg"}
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
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-full mb-4">
                  <Target className="h-4 w-4 text-green-600" />{" "}
                  <span>Our Mission</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  Empowering Developers to Tell Their Story
                </h2>
                <div className="mt-3 space-y-3 text-lg">
                  <p>
                    Every commit, pull request, and contribution tells a story.
                    GitShowcase believes that developers deserve beautiful,
                    comprehensive profiles that truly reflect their skills,
                    growth, and impact in the coding community.
                  </p>
                  <p>
                    We're building the future of developer portfolios—where data
                    meets design, and code becomes art.
                  </p>
                  <p className="mt-6 inline-flex gap-3 items-center">
                    <Heart /> Made with love for the developer community
                  </p>
                </div>
              </div>
              <div>
                <Card
                  className={
                    "bg-gray-400/15 border-none text-white shadow-full"
                  }
                >
                  <CardHeader className={"inline-flex items-center gap-4"}>
                    <Code2 className="text-purple-700" />
                    <CardTitle className={"text-xl"}>Platform Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                          <div className="text-2xl font-bold text-purple-700 mb-1">
                            {stat.value}
                          </div>
                          <div className="text-sm text-muted-foreground">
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
          <div className="text-center container mx-auto ">
            <div className="space-y-6 mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-sm">Features</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold">
                Everything You Need to Shine
              </h2>
              <p className="ext-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Comprehensive tools and insights to create the perfect developer
                portfolio
              </p>
            </div>
            <div className="box-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-gray-400/15 rounded border border-gray-400/15 text-white shadow-lg hover:shadow-xl transition-shadow duration-300 text-left"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-1 bg-purple-500/20 ">
                        <feature.icon className="size-5 text-purple-700" />
                      </div>
                      <CardTitle className="text-lg font-semibold">
                        {feature.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 px-4">
          <div className="text-center container mx-auto max-w-4xl">
            <div className="space-y-6 mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-700/20 rounded-full mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-sm">Technology</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold">
                Built with Modern Technologies
              </h2>
              <p className="ext-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                GitView is crafted using cutting-edge web technologies to ensure
                performance, security, and an exceptional user experience
              </p>
            </div>
            <div className="mt-10 flex flex-wrap sm:flex-row gap-4 justify-center">
              {technologies.map((elm, index) => {
                return (
                    <Badge
                      key={index}
                      className="bg-purple-700 py-2 px-5 rounded-full"
                    >
                      {elm}
                    </Badge>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
