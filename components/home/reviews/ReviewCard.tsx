import Image from "next/image";

type Props = {
	name: string;
	image: string;
	role: string;
	company?: string;
	desc?: string;
};

const ReviewCard = ({ name, image, role, company, desc }: Props) => {
	return (
		<div className="m-2">
			<Image src={image} alt="client review" width={60} height={60} className="rounded-full" />
			<p className="mt-6 text-white">
				{desc
					? desc
					: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa suscipit voluptate magnam earum incidunt debitis aliquam pariatur quae quos deserunt."}
			</p>
			<p className="mt-6 text-gray-400 text-sm font-semibold">
				{name} - {role}
			</p>
			<p className="text-gray-400 text-xs font-semibold">{company}</p>
		</div>
	);
};

export default ReviewCard;
