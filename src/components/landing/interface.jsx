import Image from "next/image";

export function Interface() {
  return (
    <section className="py-20 sm:py-28 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ">
            Beautiful, intuitive interface
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Interact with your GitHub data through a thoughtfully designed dashboard.
          </p>
        </div>
        <div className="flex justify-center">
          <Image
            src="/graphImage.svg"
            alt="GitShowcase Dashboard Interface"
            width={1000}
            height={600}
            className="rounded-xl shadow-2xl"
            data-ai-hint="dashboard interface"
          />
        </div>
      </div>
    </section>
  );
}