"use client";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";
import { reviewsData } from "@/constant/constant";

const responsive = {
	desktop: {
		breakpoint: { max: 3000, min: 1024 },
		items: 4,
	},
	tablet: {
		breakpoint: { max: 1024, min: 464 },
		items: 2,
	},
	mobile: {
		breakpoint: { max: 464, min: 0 },
		items: 1,
	},
};

const Review = () => {
	return (
		<div id="reviews" className="py-16 text-white min-h-[95vh]">
			<h1 className="text-center text-3xl md:text-4xl font-bold" data-aos="fade-up">
				Client <span className="text-cyan-300">Reviews</span>
			</h1>
			<div className="mt-16 w-[80%] mx-auto" data-aos="fade-left" data-aos-delay="500" data-aos-duration="2000">
				<Carousel showDots={false} responsive={responsive} infinite={true} autoPlay={true} autoPlaySpeed={2000}>
					{reviewsData.map((data, index) => (
						<ReviewCard key={index} image={data.image} name={data.name} role={data.role} company={data.company} desc={data.desc} />
					))}
				</Carousel>
			</div>
		</div>
	);
};

export default Review;
