import { FaCodepen, FaReact, FaUniversity } from "react-icons/fa";

export const NavLinks = [
	{ id: 1, url: "#home", label: "Home" },
	{ id: 2, url: "#about", label: "About" },
	{ id: 3, url: "#projects", label: "Projects" },
	{ id: 4, url: "#experiences", label: "Experiences" },
	{ id: 5, url: "#skills", label: "Skills" },
	// { id: 6, url: "#reviews", label: "Reviews" },
	{ id: 7, url: "#contact", label: "Contact" },
];

export const experiencesData = [
	{
		Icon: FaUniversity,
		company: "Gadjah Mada University",
		role: "Physics Engineering ",
		date: "November 21, 2021",
		desc: [
			"Graduated with a GPA of 3.28",
			"Learned basic programming concepts and worked with Arduino and embedded systems during academic projects.",
			"Won a robotics programming competition, focusing on logic, automation, and teamwork.",
		],
	},
	{
		Icon: FaCodepen,
		company: "PT Infimech Harmoni Technology",
		role: "Fullstack Developer",
		date: "January 3, 2022 - September 30, 2022",
		desc: [
			"Developed and maintained company profile websites to improve brand presence and information delivery.",
			"Built several data visualization websites to display charts and real-time measurement data from industrial systems.",
			"Gained hands-on experience in delivering web solutions tailored to industrial and technical use cases.",
		],
	},
	{
		Icon: FaReact,
		company: "PT Kalpika Loka Persada",
		role: "Frontend Developer",
		date: "October 10, 2022 - Now",
		desc: [
			"Developed and maintained company profile websites with a focus on responsive design and performance.",
			"Built a security application web platform featuring attendance, incident, finding, and security patrol monitoring",
			"Developed a dedicated website for TAD (Tenaga Alih Daya) projects, supporting operational and administrative workflows.",
			"Created internal web applications for company reporting, data management, and administrative processes.",
			"Actively involved in feature enhancement, bug fixing, and UI/UX improvements based on user feedback.",
		],
	},
];

export const projectsData = [
	{
		images: [
			"/images/projects/jobportal/jobportal_1.webp",
			"/images/projects/jobportal/jobportal_2.webp",
			"/images/projects/jobportal/jobportal_3.webp",
			"/images/projects/jobportal/jobportal_4.webp",
			"/images/projects/jobportal/jobportal_5.webp",
		],
		title: "Job Portal",
		tech: "MERN, TailwindCSS, axios, framer-motion, lucide-react, moment, react-hot-toast, react-router-dom, mongoose",
		url: "https://zain-jobportal.vercel.app/",
	},
	{
		images: [
			"/images/projects/blog/blog_1.webp",
			"/images/projects/blog/blog_2.webp",
			"/images/projects/blog/blog_3.webp",
			"/images/projects/blog/blog_4.webp",
		],
		title: "Zain Blog",
		tech: "MERN, clerk, cloudinary, react-query, axios, react-icons, react-quill-new, react-spinners, react-toastify, imagekit, mongoose",
		url: "https://zainal-blog.vercel.app/",
	},
	{
		images: [
			"/images/projects/greencart/greencart_1.webp",
			"/images/projects/greencart/greencart_2.webp",
			"/images/projects/greencart/greencart_3.webp",
			"/images/projects/greencart/greencart_4.webp",
		],
		title: "Greencart",
		tech: "MERN, tailwindcss, axios, react-hot-toast, react-router-dom, cloudinary, jsonwebtoken, mongoose, stripe",
		url: "https://zain-greencart.vercel.app/",
	},
	{
		images: [
			"/images/projects/gaps/gaps_1.webp",
			"/images/projects/gaps/gaps_2.webp",
			"/images/projects/gaps/gaps_3.webp",
			"/images/projects/gaps/gaps_4.webp",
			"/images/projects/gaps/gaps_5.webp",
		],
		title: "Gapara Asset Protection System (GAPS)",
		tech: "Frontend: react Js, tailwindcss, react-redux, mantine, mapbox-gl, moment, react-apexcharts, react-icons, react-qr-code, react-quill, react-select, react-to-print, sweetalert2, swiper, yup",
		url: "#",
	},
	{
		images: ["/images/projects/protrack/protrack_1.webp", "/images/projects/protrack/protrack_2.webp", "/images/projects/protrack/protrack_3.webp"],
		title: "Gapara Protrack",
		tech: "Frontend: next Js, tailwindcss, react-redux, mantine, mapbox-gl, moment, react-apexcharts, react-icons, react-qr-code, react-quill, react-select, react-to-print, sweetalert2, swiper, yup",
		url: "#",
	},
	{
		images: [
			"/images/projects/kaps/kaps_1.webp",
			"/images/projects/kaps/kaps_2.webp",
			"/images/projects/kaps/kaps_3.webp",
			"/images/projects/kaps/kaps_4.webp",
		],
		title: "Kalpika Asset Protection System (KAPS)",
		tech: "Frontend: react Js, tailwindcss, react-redux, mantine, mapbox-gl, moment, react-apexcharts, react-icons, react-qr-code, react-quill, react-select, react-to-print, sweetalert2, swiper, yup",
		url: "#",
	},
	{
		images: [
			"/images/projects/kalpika/kalpika_1.webp",
			"/images/projects/kalpika/kalpika_2.webp",
			"/images/projects/kalpika/kalpika_3.webp",
			"/images/projects/kalpika/kalpika_4.webp",
			"/images/projects/kalpika/kalpika_5.webp",
		],
		title: "Compro - PT Kalpika Loka Persada",
		tech: "Frontend: Next Js, TailwindCSS",
		url: "#",
	},
	{
		images: [
			"/images/projects/gapara/gapara_1.webp",
			"/images/projects/gapara/gapara_2.webp",
			"/images/projects/gapara/gapara_3.webp",
			"/images/projects/gapara/gapara_4.webp",
			"/images/projects/gapara/gapara_5.webp",
		],
		title: "Compro - PT Garda Paksi Nusantara",
		tech: "MERN (MongoDB, Express Js, React Js, Node Js)",
		url: "#",
	},
	{
		images: [
			"/images/projects/infimech/infimech_1.webp",
			"/images/projects/infimech/infimech_2.webp",
			"/images/projects/infimech/infimech_3.webp",
			"/images/projects/infimech/infimech_4.webp",
			"/images/projects/infimech/infimech_5.webp",
		],
		title: "Compro - PT Infimech Harmoni Teknologi",
		tech: "PHP",
		url: "#",
	},
];

export const reviewsData = [
	{
		image: "/images/c1.png",
		name: "Pramawarman",
		role: "Chief Executive Officer",
		company: "PT Kalpika Loka Persada",
	},
	{
		image: "/images/c4.png",
		name: "Andi R.",
		role: "Owner",
		company: "FnB",
		desc: "Fast work and responsible people. Hope to work together on the next project!",
	},
	{
		image: "/images/c2.png",
		name: "Iman Wahdi",
		role: "Chief Operationg Officer",
		company: "PT Kalpika Loka Persada",
	},
	{
		image: "/images/c5.png",
		name: "Derry S.",
		role: "Sales Staff",
		company: "Agency",
		desc: "Fast work and according to my needs... thank God I'm satisfied!",
	},
	{
		image: "/images/c3.png",
		name: "Raymond H.",
		role: "IT Manager",
		company: "PT Kalpika Loka Persada",
	},

	{
		image: "/images/c2.png",
		name: "Wahyu Setiawan",
		role: "Owner",
		company: "Online store",
		desc: "Great, thanks for the good work!",
	},
];

// {/* Buttons */}
// <div className="flex items-center gap-4">
// 	{/* CV Buttons */}
// 	<button
// 		className={`px-8 py-3.5 text-sm cursor-pointer rounded-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 text-white
//       hidden lg:flex items-center gap-2`}
// 	>
// 		<BiDownload className="w-5 h-5" />
// 		<span>Download CV</span>
// 	</button>

// 	{/* Burger Menu */}
// 	<HiBars3BottomRight onClick={openNav} className="w-8 h-8 cursor-pointer text-white lg:hidden" />
// </div>
