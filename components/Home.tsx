"use client";
import "aos/dist/aos.css";
import AOS from "aos";
// Files
import Contact from "./home/contact/Contact";
import Experiences from "./home/experiences/Experiences";
import Footer from "./home/footer/Footer";
import Hero from "./home/hero/Hero";
import ParticleBackground from "./home/ParticleBackground";
import Projects from "./home/projects/Projects";
import Skills from "./home/skills/Skills";
import { useEffect } from "react";
import About from "./home/about/About";

const Home = () => {
	useEffect(() => {
		const initAOS = async () => {
			await import("aos");
			AOS.init({
				duration: 1000,
				easing: "ease",
				once: true,
				anchorPlacement: "top-bottom",
			});
		};

		initAOS();
	}, []);

	return (
		<div className="overflow-hidden">
			<ParticleBackground />
			<Hero />
			<About />
			<Projects />
			<Experiences />
			<Skills />
			<Contact />
			<Footer />
		</div>
	);
};

export default Home;
