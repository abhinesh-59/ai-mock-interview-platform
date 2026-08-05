import Button from "../ui/Button";
import HeroPreview from "./HeroPreview";

function Hero() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-between gap-16 px-8 py-16 lg:flex-row">
      
      {/* Left Side */}
      <div className="max-w-3xl text-center lg:text-left">

        <span className="inline-block rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          🚀 AI Powered Interview Preparation
        </span>

        <h1 className="mt-8 text-5xl font-extrabold leading-tight text-gray-900 lg:text-7xl">
          Ace Every Interview
          <br />
          <span className="text-blue-600">
            with Artificial Intelligence
          </span>
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-500">
          Practice Technical, HR and Coding interviews with
          real-time AI feedback, performance analysis,
          resume-based questions and detailed improvement tips.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button variant="primary">
            🚀 Start Free
          </Button>

          <Button variant="outline">
            ▶ Watch Demo
          </Button>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-gray-500 sm:flex-row sm:items-center">
          <span className="text-yellow-500 text-xl">
            ⭐⭐⭐⭐⭐
          </span>

          <span className="font-medium">
            Trusted by 10,000+ Students
          </span>
        </div>

      </div>

      {/* Right Side */}
      <div className="flex justify-center">
        <HeroPreview />
      </div>

    </section>
  );
}

export default Hero;