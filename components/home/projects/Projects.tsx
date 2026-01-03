"use client";

import Image from "next/image";
import { useState } from "react";
// Files
import { projectsData } from "@/constant/constant";
import ModalProject from "./ModalProject";

const Projects = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [activeImages, setActiveImages] = useState<string[]>([]);

	return (
		<div id="projects" className="py-16 text-white relative">
			<h1 className="text-center text-3xl md:text-4xl font-bold" data-aos="fade-up">
				My <span className="text-cyan-300">Projects</span>
			</h1>
			<div className="w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
				{projectsData.map((data, index) => (
					<div key={index} data-aos="zoom-in" data-aos-delay={(index + 1) * 100} className="flex flex-col justify-between">
						<Image
							src={data.images[0]}
							alt={`project ${index + 1}`}
							width={500}
							height={100}
							className="rounded-lg opacity-75 border-8 hover:border-cyan-300 transition-all duration-300 cursor-pointer object-cover object-top max-h-[250px]"
							onClick={() => {
								setIsOpen(true);
								setActiveImages(data.images);
								setIsOpen(true);
							}}
						/>
						<div>
							<h2>
								<a
									href={data.url}
									target="_blank"
									className={`mt-4 md:text-lg font-semibold ${data.url === "#" ? "cursor-text" : "hover:text-cyan-300"} transition-all duration-300`}
								>
									{data.title}
								</a>
							</h2>
							<h2 className="pt-2 font-medium text-xs flex items-start gap-2 text-gray-400">{data.tech}</h2>
						</div>
					</div>
				))}
			</div>

			{isOpen && <ModalProject images={activeImages} setIsOpen={setIsOpen} />}
		</div>
	);
};

export default Projects;
