import "./globals.css";
import { Gabarito, Onest } from "next/font/google";
import AuthProvider from "@/context/AuthProvider";
import ActiveStatus from "./components/ActiveStatus";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
});

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-gabarito",
  display: "swap",
});

export const metadata = {
  title: "Chika",
  description: "Ano'ng chika? Catch up with your people, live.",
  themeColor: "#4A1F73",
};

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" className={`${onest.variable} ${gabarito.variable}`}>
      <body className="font-sans">
        <ActiveStatus />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
