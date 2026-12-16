import Link from "next/link";
import Logo from "@/components/Logo";
export default function L({ children }: { children: React.ReactNode }) {
  return (<main className="hero-bg min-h-screen grid place-items-center px-6 py-12"><div className="grid gap-8 place-items-center w-full"><Link href="/"><Logo dark /></Link>{children}</div></main>);
}
