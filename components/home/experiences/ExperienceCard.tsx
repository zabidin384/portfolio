import { IconType } from "react-icons";

type Props = {
	Icon: IconType;
	company: string;
	role: string;
	date?: string;
	desc?: string[];
	index: number;
};

const ResumeCard = ({ Icon, company, role, date, desc, index }: Props) => {
	return (
		<div
			className="flex items-center gap-6 bg-blue-950/25 transition duration-300 p-4 sm:p-8 rounded-lg mb-6"
			data-aos="fade-right"
			data-aos-delay={(index + 1) * 300}
		>
			<div className="w-10 h-10 sm:w-14 sm:h-14 bg-blue-950 rounded-full flex items-center justify-center flex-col">
				<Icon className="w-6 h-6 sm:w-8 sm:h-8" />
			</div>
			<div className="flex-1">
				{date && <h1 className="text-gray-400 text-xs sm:text-sm">{date}</h1>}
				<h1 className="sm:text-lg md:text-xl font-semibold">
					{role} - {company}
				</h1>
				<div className="mt-2 text-gray-400 text-sm sm:text-base">
					{desc?.map((data, i) => (
						<ul key={i}>
							<li>- {data}</li>
						</ul>
					))}{" "}
				</div>
			</div>
		</div>
	);
};

export default ResumeCard;
