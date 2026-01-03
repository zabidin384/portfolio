const About = () => {
	return (
		<div id="about" className="pt-16 pb-8 text-white min-h-[95vh]">
			<h1 className="text-3xl md:text-4xl font-bold text-center" data-aos="fade-up">
				About <span className="text-cyan-300">Me</span>
			</h1>
			<div className="w-[90%] lg:w-[80%] mx-auto mt-8 flex flex-col gap-4 lg:gap-5 lg:text-lg">
				<p data-aos="fade-right" data-aos-delay={150}>
					I am a web developer with a strong focus on full-stack development using JavaScript and PHP technologies. I have hands-on experience working
					with modern frameworks such as React.js, Next.js, Node.js, and Laravel, which I use to build scalable, efficient, and user-friendly web
					applications.
				</p>
				<p data-aos="fade-right" data-aos-delay={300}>
					With more than three years of professional experience in the industry, I have been involved in developing, maintaining, and optimizing
					web-based systems in real-world production environments. Since October 2022, I have been actively working at an IT company based in South
					Jakarta, collaborating with cross-functional teams to deliver reliable and impactful digital solutions.
				</p>
				<p data-aos="fade-right" data-aos-delay={450}>
					I earned my bachelor&apos;s degree in Engineering Physics from Universitas Gadjah Mada (UGM) with a GPA of 3.28. My academic background
					trained me to think analytically, solve complex problems, and approach challenges with a structured mindset—skills that translate strongly
					into software development. My interest in coding began during my university years and gradually grew into a long-term passion.
				</p>
				<p data-aos="fade-right" data-aos-delay={600}>
					I am largely self-taught in programming, continuously improving my skills through online courses, technical documentation, and hands-on
					practice. Over the years, I have completed various training programs and worked on multiple projects involving different teams,
					technologies, and problem domains. This experience has helped me adapt quickly, communicate effectively, and deliver solutions that meet
					both technical and business needs.
				</p>
				<p data-aos="fade-right" data-aos-delay={750}>
					I am passionate about learning new technologies, writing clean and maintainable code, and building products that provide real value to
					users. Interested in working together? Please{" "}
					<a href="#contact" className="text-cyan-300 hover:underline">
						contact me
					</a>{" "}
					right now!
				</p>
			</div>
		</div>
	);
};

export default About;
