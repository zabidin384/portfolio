import "./globals.css";
import { Bounce, ToastContainer } from "react-toastify";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import ResponsiveNav from "@/components/home/navbar/ResponsiveNav";

const font = Inter({
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Zainal's Portfolio",
	description: "Portfolio built with Next.js 15",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth">
			<body className={`${font.className} antialiased bg-[#0d0d1f]`}>
				<ToastContainer position="top-right" autoClose={5000} pauseOnFocusLoss pauseOnHover transition={Bounce} />
				<ResponsiveNav />
				{children}
			</body>
		</html>
	);
}
