import { useState } from "react";
import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { toast } from "react-toastify";

const Contact = () => {
	const [loading, setLoading] = useState(false);
	const [name, setName] = useState("second");
	const [email, setEmail] = useState("second");
	const [message, setMessage] = useState("second");

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (name === "" || email === "" || message === "") return toast.error("All field are required!");

		setLoading(true);
		setTimeout(() => {
			setName("");
			setEmail("");
			setMessage("");
			setLoading(false);
			toast.success("Message has been sent successfully!");
		}, 5000);
	};

	return (
		<div id="contact" className="pt-16 pb-8 text-white min-h-[95vh]">
			<h1 className="text-3xl md:text-4xl font-bold text-center" data-aos="fade-up">
				My <span className="text-cyan-300">Contact</span>
			</h1>
			<div className="w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10">
				{/* Left Section */}
				<div data-aos="fade-right" data-aos-delay="500">
					{/* Description */}
					<p className="text-gray-200 mt-6 sm:text-lg">
						Whether you&apos;re looking to build a new website, improve your existing platform, or bring a unique project to life, I&apos;m
						here to help.
					</p>
					<p className="text-gray-200 mt-6 sm:text-lg">
						Reach out me today and let&apos;s discuss how I can help you to achieve your goals!
					</p>
					{/* Contact and address */}
					<div className="my-16">
						<div className="flex items-center gap-3 mb-4">
							<BiEnvelope className="w-8 h-8" />
							<p className="text-xl font-semibold">zabidin384@gmail.com</p>
						</div>
						<div className="flex items-center gap-3 mb-4">
							<BiPhone className="w-8 h-8" />
							<p className="text-xl font-semibold">+6282285096369</p>
						</div>
						<div className="flex items-center gap-3 mb-4">
							<BiMap className="w-8 h-8" />
							<p className="text-xl font-semibold">South Tangerang, Indonesia</p>
						</div>
					</div>
					{/* Social media */}
					<div className="flex items-center gap-3">
						<a
							href="https://github.com/zabidin384"
							target="_blank"
							className={`w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 
							hover:scale-110 transition duration-500`}
						>
							<FaGithub className="w-6 h-6 " />
						</a>
						<a
							href="https://www.instagram.com/zainal_tf/"
							target="_blank"
							className={`w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 
							hover:scale-110 transition duration-500`}
						>
							<FaInstagram className="w-6 h-6 " />
						</a>
						<a
							href="https://web.facebook.com/zainal.abidin.336717/"
							target="_blank"
							className={`w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 
							hover:scale-110 transition duration-500`}
						>
							<FaFacebook className="w-6 h-6 " />
						</a>
						<a
							href="https://www.linkedin.com/in/zainal-abidin-4b09a6379/"
							target="_blank"
							className={`w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center cursor-pointer flex-col hover:bg-blue-800 
							hover:scale-110 transition duration-500`}
						>
							<FaLinkedin className="w-6 h-6 " />
						</a>
					</div>
				</div>

				{/* Right Section */}
				<form
					onSubmit={handleSubmit}
					className="mt-16 sm:mt-8 p-5 sm:p-10 rounded-lg bg-blue-950 flex flex-col gap-6 text-gray-200"
					data-aos="fade-left"
					data-aos-delay="500"
				>
					<div>
						<label className="text-white">Name :</label>
						<input
							type="text"
							placeholder="Name..."
							value={name}
							onChange={(e) => setName(e.target.value)}
							className="px-4 py-2 mt-2 bg-blue-900 outline-0 rounded-md w-full placeholder:text-gray-200"
						/>
					</div>
					<div>
						<label className="text-white">Email :</label>
						<input
							type="text"
							placeholder="Email..."
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="px-4 py-2 mt-2 bg-blue-900 outline-0 rounded-md w-full placeholder:text-gray-200"
						/>
					</div>
					<div>
						<label className="text-white">Message :</label>
						<textarea
							placeholder="Your message..."
							rows={5}
							value={message}
							onChange={(e) => setMessage(e.target.value)}
							className="px-4 py-2 mt-2 bg-blue-900 outline-0 rounded-md w-full placeholder:text-gray-200"
						/>
					</div>
					<button
						type="submit"
						className={`mt-4 py-2 bg-blue-800 hover:bg-blue-900 transition duration-500 rounded-md ${
							loading ? "cursor-not-allowed" : "cursor-pointer"
						}`}
					>
						{loading ? "Sending..." : "Submit"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default Contact;
