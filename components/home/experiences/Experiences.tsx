import ExperienceCard from "./ExperienceCard";
import { experiencesData } from "@/constant/constant";

const Resume = () => {
	return (
		<div id="experiences" className="py-16 text-white">
			<div className="w-[90%] sm:w-[80%] mx-auto">
				<h1 className="text-3xl md:text-4xl font-bold text-center" data-aos="fade-up">
					My <span className="text-cyan-300">Experiences</span>
				</h1>
				<div className="mt-8">
					{experiencesData.map((data, index) => (
						<ExperienceCard key={index} Icon={data.Icon} company={data.company} role={data.role} date={data.date} desc={data.desc} index={index} />
					))}
				</div>
			</div>
		</div>
	);
};

export default Resume;
