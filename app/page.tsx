import { GitHubStatsForm } from "@/components/github-stats-form";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center px-4 py-16 sm:px-8">
        <GitHubStatsForm />
      </main>
    </div>
  );
}
