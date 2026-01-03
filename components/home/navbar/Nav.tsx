"use client";
import { NavLinks } from "@/constant/constant";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";

type Props = {
	openNav: () => void;
};

const Nav = ({ openNav }: Props) => {
	const [navBg, setNavBg] = useState(false);

	useEffect(() => {
		const handler = () => {
			if (window.scrollY >= 90) setNavBg(true);
			else setNavBg(false);
		};
		window.addEventListener("scroll", handler);

		return () => window.removeEventListener("scroll", handler);
	}, []);

	return (
		<div className={`transition-all duration-200 h-[8vh] z-40 fixed w-full text-white ${navBg ? "bg-[#0f142ed9] shadow-md" : ""}`}>
			<div className="flex items-center h-full justify-between w-[90%] mx-auto">
				{/* Logo */}
				<a href="#home" className="group flex items-center gap-2 cursor-pointer">
					<div className="w-8 h-8 rounded-full flex items-center justify-center flex-col">
						<Image src="/logo.jpg" alt="logo" width={28} height={28} className="rounded-full" />
					</div>
					<h1 className="font-bold group-hover:text-cyan-300 transition duration-500">Zainal</h1>
				</a>

				{/* Navlinks */}
				<div className="hidden md:flex items-center gap-5 lg:gap-10">
					{NavLinks.map((link) => {
						return (
							<a key={link.id} href={link.url} className="text-base hover:text-cyan-300 font-medium transition duration-300">
								<p>{link.label}</p>
							</a>
						);
					})}
				</div>

				<HiBars3BottomRight onClick={openNav} className="w-10 h-10 sm:w-12 sm:h-12 cursor-pointer text-white md:hidden" />
			</div>
		</div>
	);
};

export default Nav;
