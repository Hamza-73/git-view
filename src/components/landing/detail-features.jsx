import React from "react";
import {
  LayoutDashboard,
  FileText,
  Activity,
  ListChecks,
  UploadCloud,
  Sparkles,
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

export default function DetailFeature() {
  const features = [
    {
      icon: LayoutDashboard,
      title: "Interactive Dashboard",
      description:
        "Gain deep insights into your GitHub activity. Filter by repository, PR status, or search for specific contributions. Visualize trends and project impact.",
    },
    {
      icon: FileText,
      title: "PR Summaries & Stats",
      description:
        "Instantly view statistics for your open, merged, and closed pull requests. Understand your development throughput and identify bottlenecks with ease.",
    },
    {
      icon: Activity,
      title: "Contribution Timeline",
      description:
        "A visual graph of your contributions. Discover your coding patterns, busiest periods, and overall engagement across all your repositories.",
    },
    {
      icon: ListChecks,
      title: "Advanced PR Management",
      description:
        "Access a detailed, filterable, and searchable list of all your pull requests. Effortlessly find what you're looking for and track its current status.",
    },
    {
      icon: Sparkles, // Changed from UploadCloud for AI feature
      title: "AI-Powered Summaries",
      description:
        "Let AI generate concise summaries of your key contributions. Perfect for your resume, portfolio, or professional profiles.",
    },
    {
      icon: UploadCloud, // Re-using UploadCloud for general export/share
      title: "Shareable Showcase",
      description:
        "Generate a shareable link to your profile, or export a summary of your work. Let your contributions speak for themselves effectively.",
    },
  ];
  return (
    <>
      <section>
        <div className="container mx-auto py-16 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">
              Powerful Features, Beautifully Presented
            </h2>
            <p className="max-w-xl mx-auto text-muted- ">
              Explore how GitShowcase helps you understand and showcase your
              GitHub contributions.
            </p>
          </div>
          <div className="box-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gray-400/15 rounded border border-gray-400/15 text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/20 ">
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
    </>
  );
}
