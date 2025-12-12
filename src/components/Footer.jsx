import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone, FiHeart } from 'react-icons/fi';

const socialLinks = [
	{ icon: FaInstagram, href: 'https://www.instagram.com/', label: 'Instagram', color: 'from-pink-500 to-purple-500' },
	{ icon: FaTwitter, href: 'https://twitter.com/', label: 'Twitter', color: 'from-blue-400 to-blue-600' },
	{ icon: FaYoutube, href: 'https://www.youtube.com/', label: 'YouTube', color: 'from-red-500 to-red-700' },
	{ icon: FaLinkedin, href: 'https://www.linkedin.com/', label: 'LinkedIn', color: 'from-blue-600 to-blue-800' },
];

function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="relative mt-32 overflow-hidden">
			{/* Animated wave separator */}
			<div className="absolute top-0 left-0 right-0 h-24 -mt-24">
				<svg
					className="w-full h-full"
					viewBox="0 0 1200 120"
					preserveAspectRatio="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<motion.path
						d="M0,0 C300,80 900,80 1200,0 L1200,120 L0,120 Z"
						className="fill-bg-soft opacity-50"
						initial={{ pathLength: 0 }}
						whileInView={{ pathLength: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 2 }}
					/>
				</svg>
			</div>

			{/* Gradient border top */}
			<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

			{/* Background effects */}
			<div className="absolute inset-0 bg-gradient-to-b from-bg-soft to-bg-elevated" />
			<div className="dot-pattern absolute inset-0 opacity-10" />
			<div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
			<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-float-slow" />

			<div className="relative app-container py-16">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
					{/* Brand Section */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="lg:col-span-1"
					>
						<div className="flex items-center gap-3 mb-4 group">
							<motion.div
								whileHover={{ rotate: 360 }}
								transition={{ duration: 0.6 }}
								className="relative"
							>
								{/* Glow effect */}
								<div
									className="absolute inset-0 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity"
									style={{ background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))' }}
								/>
								<div
									className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold text-bg shadow-glow-md"
									style={{
										background: 'linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))',
									}}
								>
									10
								</div>
							</motion.div>
							<div>
								<h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors">Alejandro Silva</h3>
								<p className="text-xs text-text-muted uppercase tracking-wider">Elite Midfielder</p>
							</div>
						</div>
						<p className="text-sm text-text-muted leading-relaxed">
							Award-winning football portfolio showcasing elite performance, stats, and career highlights.
						</p>
					</motion.div>

					{/* Quick Links */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.1 }}
						className="lg:col-span-1"
					>
						<h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Quick Links</h4>
						<ul className="space-y-2">
							{['Profile', 'Highlights', 'Contact', 'Privacy Policy'].map((link, i) => (
								<motion.li
									key={link}
									initial={{ opacity: 0, x: -10 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ delay: 0.1 + i * 0.05 }}
								>
									<a
										href="#"
										className="text-sm text-text-muted hover:text-primary transition-all duration-300 inline-flex items-center group"
									>
										<span className="w-0 group-hover:w-4 h-px bg-primary transition-all duration-300 mr-0 group-hover:mr-2" />
										{link}
									</a>
								</motion.li>
							))}
						</ul>
					</motion.div>

					{/* Contact Info */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="lg:col-span-1"
					>
						<h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Contact</h4>
						<div className="space-y-3">
							{[
								{ icon: FiMail, text: 'alejandro.silva@football.com' },
								{ icon: FiPhone, text: '+1 (555) 123-4567' },
								{ icon: FiMapPin, text: 'Barcelona, Spain' }
							].map((item, i) => (
								<motion.div
									key={i}
									initial={{ opacity: 0, x: -10 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ delay: 0.2 + i * 0.05 }}
									className="flex items-center gap-3 text-sm text-text-muted group hover:text-text transition-colors"
								>
									<item.icon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
									<span>{item.text}</span>
								</motion.div>
							))}
						</div>
					</motion.div>
				</div>

				{/* Divider */}
				<motion.div
					initial={{ scaleX: 0 }}
					whileInView={{ scaleX: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 1, delay: 0.3 }}
					className="h-px bg-gradient-to-r from-transparent via-border/30 to-transparent mb-8"
				/>

				{/* Bottom Section */}
				<div className="flex flex-col md:flex-row items-center justify-between gap-6">
					<motion.p
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="text-xs text-text-muted text-center md:text-left"
					>
						© {year} Alejandro Silva. All rights reserved. Crafted for modern scouting and brand stories.
					</motion.p>

					{/* Social Links */}
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.5 }}
						className="flex items-center gap-3"
					>
						{socialLinks.map((social, index) => (
							<motion.a
								key={social.label}
								href={social.href}
								target="_blank"
								rel="noreferrer"
								aria-label={social.label}
								initial={{ opacity: 0, scale: 0, rotate: -180 }}
								whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: 0.5 + index * 0.1, type: 'spring' }}
								whileHover={{ scale: 1.2, rotate: 5, y: -3 }}
								whileTap={{ scale: 0.9 }}
								className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-text-muted overflow-hidden group hover-lift"
								style={{
									background: 'rgba(255, 255, 255, 0.05)',
									border: '1px solid rgba(255, 255, 255, 0.1)',
								}}
							>
								{/* Hover gradient */}
								<div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

								{/* Icon */}
								<social.icon className="relative z-10 w-5 h-5 group-hover:text-white transition-colors" />

								{/* Glow effect */}
								<div className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-lg bg-primary/50" />
							</motion.a>
						))}
					</motion.div>
				</div>

				{/* Signature */}
				<motion.div
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.8 }}
					className="mt-8 text-center"
				>
					<p className="text-[10px] text-text-muted/50 uppercase tracking-widest flex items-center justify-center gap-1">
						Designed with <motion.span
							animate={{ scale: [1, 1.2, 1] }}
							transition={{ duration: 1, repeat: Infinity }}
							className="text-primary"
						><FiHeart className="inline w-3 h-3 fill-primary" /></motion.span> for Champions
					</p>
				</motion.div>
			</div>
		</footer>
	);
}

export default Footer;
