import { Suspense } from "react";
import { GitHubStatsForm } from "@/components/github-stats-form";
import { Footer } from "@/components/footer";

function GitHubStatsFormWrapper() {
  return <GitHubStatsForm />;
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-8">
        <div className="flex w-full max-w-4xl flex-col items-center justify-center">
          <Suspense fallback={<div>Loading...</div>}>
            <GitHubStatsFormWrapper />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
