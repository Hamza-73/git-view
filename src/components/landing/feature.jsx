import React from "react";
import {
  Eye,
  BarChart3,
  ListFilter,
  Share2,
  Sparkles,
  CheckCircle,
  UserSquare,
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

export default function Feature() {
  const features = [
    {
      icon: Eye,
      title: "Visualize Your PRs",
      description:
        "Get a clear view of all your pull requests across repositories with intuitive filtering.",
    },
    {
      icon: BarChart3,
      title: "PR Analytics",
      description:
        "See trends and patterns in your contribution activity with beautiful charts and stats.",
    },
    {
      icon: CheckCircle,
      title: "Track Contributions",
      description:
        "Monitor your open, merged, and closed PRs with real-time updates and summaries.",
    },
    {
      icon: UserSquare,
      title: "Shareable Profiles",
      description:
        "Create a public profile to showcase your GitHub contributions on your resume or portfolio.",
    },
    {
      icon: Sparkles,
      title: "AI Contribution Summarizer",
      description:
        "Generate summaries of key contributions for your profile or resume.",
    },
    {
      icon: ListFilter,
      title: "Advanced Filtering",
      description:
        "Quickly find specific contributions with powerful search and filtering options.",
    },
  ];

  return (
    <>
      <section>
        <div className="container mx-auto py-16 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">
              Key Features of Git View
            </h2>
            <p className="max-w-2xl mx-auto text-muted- ">
              Git View offers a comprehensive suite of tools to enhance your
              GitHub experience, including real-time visualization of commits,
              branches, and repository statistics. Effortlessly track changes
              and collaborate with your team in an intuitive interface.
            </p>
          </div>
          <div className="box-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gray-400/15 border border-gray-400/15 text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-purple-500/20 ">
                      <feature.icon className="size-5 text-purple-700" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-lg font-semibold mb-4">
                    {feature.title}
                  </CardTitle>
                  <p className="text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
