import Image from "next/image";
import { useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";

type Props = {
	images: string[];
	setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const ModalProject = ({ images, setIsOpen }: Props) => {
	const [current, setCurrent] = useState(0);
	const isFirst = current === 0;
	const isLast = current === images.length - 1;
	const scrollRef = useRef<HTMLDivElement | null>(null);

	const scrollToTop = () => {
		scrollRef.current?.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	const nextSlide = () => {
		if (isLast) return;
		scrollToTop();
		setCurrent((prev) => (prev + 1) % images.length);
	};

	const prevSlide = () => {
		if (isFirst) return;
		scrollToTop();
		setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
	};

	return (
		<div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
			{/* Close button */}
			<button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-white text-3xl cursor-pointer">
				<FaXmark />
			</button>

			{/* Left Arrow */}
			<button
				onClick={prevSlide}
				className={`absolute left-6 text-blue-800 text-4xl ${isFirst ? "text-gray-500 cursor-not-allowed" : "cursor-pointer"}`}
			>
				<FaChevronLeft />
			</button>

			{/* Image */}
			<div ref={scrollRef} className="w-[90%] md:max-w-[80%] h-[95%] relative overflow-y-auto">
				<Image src={images[current]} alt="project image" width={800} height={100} className="w-full rounded-xl" />
			</div>

			{/* Right Arrow */}
			<button
				onClick={nextSlide}
				className={`absolute right-6 text-blue-800 text-4xl ${isLast ? "text-gray-500 cursor-not-allowed" : "cursor-pointer"}`}
			>
				<FaChevronRight />
			</button>
		</div>
	);
};

export default ModalProject;
