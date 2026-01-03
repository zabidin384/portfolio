import { CgClose } from "react-icons/cg";
import { NavLinks } from "@/constant/constant";

type Props = {
	showNav: boolean;
	closeNav: () => void;
};

const MobileNav = ({ showNav, closeNav }: Props) => {
	const navOpen = showNav ? "translate-x-0" : "translate-x-[100%]";

	return (
		<div>
			{/* Overlay */}
			<div className={`${navOpen} fixed inset-0 transform transition-all right-0 duration-500 z-40 bg-black opacity-70 w-full h-screen`}></div>

			{/* Navlinks */}
			<div
				className={`${navOpen} text-white fixed justify-center flex flex-col h-full transform transition-all duration-500 w-[80%] sm:w-[60%]
        bg-blue-950 space-y-6 z-[100050] right-0`}
			>
				{NavLinks.map((link) => (
					<a key={link.id} href={link.url}>
						<p className="text-white w-fit text-xl ml-12 pb-1 sm:text-[30px]">{link.label}</p>
					</a>
				))}

				{/* Close icon */}
				<CgClose onClick={closeNav} className="absolute top-[1.4rem] right-[1.4rem] w-10 h-10 sm:w-12 sm:h-12" />
			</div>
		</div>
	);
};

export default MobileNav;
