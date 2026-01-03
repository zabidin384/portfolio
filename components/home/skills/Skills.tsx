import {
	SiAxios,
	SiBootstrap,
	SiCss3,
	SiEslint,
	SiExpress,
	SiFigma,
	SiFirebase,
	SiGithub,
	SiJavascript,
	SiJsonwebtokens,
	SiLaravel,
	SiMongodb,
	SiMysql,
	SiNextdotjs,
	SiNodedotjs,
	SiPhp,
	SiPostman,
	SiReact,
	SiReactquery,
	SiReacttable,
	SiRedux,
	SiShadcnui,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";

export const skillsData = [
	{ name: "JavaScript", icon: <SiJavascript />, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
	{ name: "TypeScript", icon: <SiTypescript />, url: "https://www.typescriptlang.org/" },
	{ name: "Node Js", icon: <SiNodedotjs />, url: "https://nodejs.org/" },
	{ name: "Express Js", icon: <SiExpress />, url: "https://expressjs.com/" },
	{ name: "React Js", icon: <SiReact />, url: "https://react.dev/" },
	{ name: "Next Js", icon: <SiNextdotjs />, url: "https://nextjs.org/" },
	{ name: "PHP", icon: <SiPhp />, url: "https://www.php.net/" },
	{ name: "Laravel", icon: <SiLaravel />, url: "https://laravel.com/" },
	{ name: "mongoDB", icon: <SiMongodb />, url: "https://www.mongodb.com/" },
	{ name: "MySQL", icon: <SiMysql />, url: "https://www.mysql.com/" },
	{ name: "Firebase", icon: <SiFirebase />, url: "https://firebase.google.com/" },
	{ name: "CSS", icon: <SiCss3 />, url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
	{ name: "Bootstrap", icon: <SiBootstrap />, url: "https://getbootstrap.com/" },
	{ name: "TailwindCSS", icon: <SiTailwindcss />, url: "https://tailwindcss.com/" },
	{ name: "Shadcn", icon: <SiShadcnui />, url: "https://ui.shadcn.com/" },
	{ name: "Github", icon: <SiGithub />, url: "https://github.com/" },
	{ name: "Postman", icon: <SiPostman />, url: "https://www.postman.com/" },
	{ name: "Figma", icon: <SiFigma />, url: "https://www.figma.com/" },
	{ name: "Redux", icon: <SiRedux />, url: "https://react-redux.js.org/" },
	{ name: "React Query", icon: <SiReactquery />, url: "https://tanstack.com/query/latest" },
	{ name: "Axios", icon: <SiAxios />, url: "https://axios-http.com/" },
	{ name: "JWT", icon: <SiJsonwebtokens />, url: "https://www.jwt.io/" },
	{ name: "React Table", icon: <SiReacttable />, url: "https://tanstack.com/table/latest" },
	{ name: "Eslint", icon: <SiEslint />, url: "https://eslint.org/" },
];

const Skills = () => {
	return (
		<div id="skills" className="py-16 text-white">
			<h1 className="text-center text-3xl md:text-4xl font-bold" data-aos="fade-up">
				My <span className="text-cyan-300">Skills</span>
			</h1>
			<div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 p-8 sm:p-16 gap-8 sm:gap-16">
				{skillsData.map((data, index) => (
					<a
						href={data.url}
						target="_blank"
						key={index}
						className="group flex flex-col items-center justify-center transition duration-500 hover:scale-110 cursor-pointer"
					>
						<div data-aos="zoom-in" data-aos-delay={(index + 1) * 100}>
							<div className="text-4xl sm:text-7xl mb-4 group-hover:text-cyan-300">{data.icon}</div>
							<p className="group-hover:text-cyan-300 text-sm sm:text-base">{data.name}</p>
						</div>
					</a>
				))}
			</div>
		</div>
	);
};

export default Skills;
