"use client";
import Image from "next/image";
import Typewriter from "typewriter-effect";
import { BiDownvote } from "react-icons/bi";
import { PiPhone } from "react-icons/pi";

const Hero = () => {
	return (
		<div id="home" className="relative h-screen flex flex-col items-center justify-center text-white overflow-hidden">
			<div className="relative z-10 flex flex-col items-center">
				<Image src="/images/s0.jpg" alt="hero image" width={150} height={150} className="rounded-full object-cover opacity-85" data-aos="fade-down" />
				<h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl mt-6 text-center font-bold tracking-wide" data-aos="fade-up" data-aos-delay="500">
					Creating Dynamic and Modern <br /> Web Products
				</h1>
				<h2 className="mt-5 px-2 text-center text-sm sm:text-2xl font-medium flex items-center" data-aos="fade-up" data-aos-delay="500">
					Hi! I&apos;m Zainal - A Passionate
					<span className="text-cyan-300 font-bold">
						<Typewriter
							options={{
								strings: ["Frontend Developer", "Backend Developer", "Fullstack Developer"],
								autoStart: true,
								loop: true,
								delay: 75,
								deleteSpeed: 50,
								wrapperClassName: "pl-2",
							}}
						/>
					</span>
				</h2>
				<div className="flex gap-8" data-aos="fade-up" data-aos-delay="1000">
					<a
						href="#contact"
						className="mt-24 px-10 py-4 bg-blue-800 hover:bg-cyan-300 hover:text-blue-950 transition duration-1000 cursor-pointer rounded-full text-lg font-medium"
					>
						<PiPhone className="w-5 h-5 mr-2 inline-block" />
						<span>Contact me</span>
					</a>
					<a
						href="#projects"
						className={`mt-24 px-10 py-4 bg-blue-950 hover:bg-cyan-300 hover:text-blue-950 transition duration-1000 cursor-pointer rounded-full 
							text-lg font-medium hidden sm:block`}
					>
						<span>See my projects</span>
						<BiDownvote className="w-5 h-5 ml-2 inline-block" />
					</a>
				</div>
			</div>
		</div>
	);
};

export default Hero;
