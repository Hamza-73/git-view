import React from "react";
import { MoveRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <>
      <section className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white lg:py-40 py-24 sm:py-32">
        <div className="cntainer mx-auto px-4">
          <div className="text-center">
            <div>
              <h1 className="lg:text-7xl text-4xl font-extrabold mb-4 max-w-3xl mx-auto">
                Visualize Your <span className="text-purple-700">GitHub</span>{" "}
                Repositories
              </h1>
              <p className="text-lg md:text-xl mb-8 text-muted-foreground">
                Effortlessly track changes, branches, and commits with Git View.
              </p>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className={
                  "cursor-pointer bg-purple-800 hover:bg-purple-700 text-white py-6"
                }
                size={"lg"}
              >
                View Dashboard <MoveRight className="ml-2" />
              </Button>
              <Button
                className={
                  "cursor-pointer bg-purple-800 hover:bg-purple-700 text-white py-6"
                }
                size={"lg"}
              >
                <Github className="mr-2" /> Sign in with Github
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
0;
