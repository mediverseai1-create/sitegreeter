import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import Logo from "@/components/Logo";
export const metadata = { title: "Pick a meeting time" };
export default async function Book({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  return (
    <main className="hero-bg min-h-screen px-6 py-12">
      <div className="mx-auto max-w-3xl"><Link href="/"><Logo dark /></Link>
        <h1 className="text-3xl md:text-4xl font-bold mt-8">Pick a meeting time</h1>
        <p className="mt-2">Times are shown in your local time zone.</p>
        <BookingForm k={key} /></div>
    </main>
  );
}
