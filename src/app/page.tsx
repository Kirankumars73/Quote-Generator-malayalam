import { QuoteGenerator } from "@/components/quote-generator";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(hsl(var(--primary)/0.1),transparent_70%)]"></div>
      <QuoteGenerator />
    </main>
  );
}
