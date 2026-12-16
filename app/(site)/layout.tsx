import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Banner from "@/components/Banner";
import ChatDock from "@/components/ChatDock";
export default function L({ children }: { children: React.ReactNode }) { return (<><Banner /><Header />{children}<Footer /><ChatDock /></>); }
