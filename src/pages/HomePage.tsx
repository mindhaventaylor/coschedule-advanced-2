import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
	SparklesIcon,
	ChartBarIcon,
	BoltIcon,
	DevicePhoneMobileIcon,
	GlobeAltIcon,
	RocketLaunchIcon,
	CheckCircleIcon,
	StarIcon,
} from '@heroicons/react/24/outline';

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.5 },
};

const staggerContainer = {
	animate: {
		transition: {
			staggerChildren: 0.1,
		},
	},
};

export const HomePage: React.FC = () => {
	const platforms = [
		{ name: 'YouTube', icon: '📺', color: 'from-red-500 to-red-600' },
		{ name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-600' },
		{ name: 'TikTok', icon: '🎵', color: 'from-cyan-500 to-blue-600' },
		{ name: 'Email', icon: '📧', color: 'from-blue-500 to-indigo-600' },
		{ name: 'Blog', icon: '📝', color: 'from-green-500 to-emerald-600' },
		{ name: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-700' },
		{ name: 'Facebook', icon: '👥', color: 'from-blue-500 to-blue-600' },
		{ name: 'Twitter', icon: '🐦', color: 'from-sky-500 to-blue-500' },
	];

	const features = [
		{
			icon: <SparklesIcon className="h-6 w-6" />,
			title: 'AI-Powered Generation',
			description: 'Generate dozens of headline variations instantly with advanced AI technology.',
			gradient: 'from-primary-500 to-secondary-500',
		},
		{
			icon: <ChartBarIcon className="h-6 w-6" />,
			title: 'Real-Time Scoring',
			description: 'Get instant feedback with our 0-100 scoring system based on proven metrics.',
			gradient: 'from-secondary-500 to-accent-400',
		},
		{
			icon: <BoltIcon className="h-6 w-6" />,
			title: 'Word Balance Analysis',
			description: 'Optimize your headlines with power words, emotional triggers, and uncommon terms.',
			gradient: 'from-accent-400 to-primary-500',
		},
		{
			icon: <DevicePhoneMobileIcon className="h-6 w-6" />,
			title: 'Multi-Platform Optimization',
			description: 'Tailored recommendations for YouTube, Instagram, TikTok, and more.',
			gradient: 'from-emerald-500 to-green-600',
		},
		{
			icon: <GlobeAltIcon className="h-6 w-6" />,
			title: 'SEO Optimization',
			description: 'Maximize your search engine visibility with SEO-friendly headlines.',
			gradient: 'from-amber-500 to-orange-600',
		},
		{
			icon: <RocketLaunchIcon className="h-6 w-6" />,
			title: 'Browser Extension',
			description: 'Work seamlessly across all your favorite platforms with our extension.',
			gradient: 'from-rose-500 to-pink-600',
		},
	];

	const testimonials = [
		{
			name: 'Sarah Johnson',
			role: 'Content Creator',
			image: '/marketing_team_3.png',
			content: 'This tool has transformed how I create headlines. My engagement rates have increased by 40%!',
			rating: 5,
		},
		{
			name: 'Michael Chen',
			role: 'Marketing Director',
			image: '/marketing_team_4.jpg',
			content: 'The AI-powered suggestions are incredibly accurate. It saves me hours every week.',
			rating: 5,
		},
		{
			name: 'Emily Rodriguez',
			role: 'Social Media Manager',
			image: '/marketing_team_9.png',
			content: 'The multi-platform optimization feature is a game-changer for our content strategy.',
			rating: 5,
		},
	];

	const stats = [
		{ label: 'Headlines Analyzed', value: '10M+' },
		{ label: 'Active Users', value: '50K+' },
		{ label: 'Platforms Supported', value: '8' },
		{ label: 'Average Score Improvement', value: '+35%' },
	];

	return (
		<div className="overflow-hidden">
			{/* Hero Section */}
			<section className="relative pt-20 pb-32 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 overflow-hidden">
				{/* Animated Background */}
				<div className="absolute inset-0 overflow-hidden">
					<div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-accent-400/10 rounded-full blur-3xl animate-float" />
					<div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-accent-400/10 via-secondary-500/10 to-primary-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
				</div>

				<div className="container mx-auto px-4 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						className="text-center max-w-4xl mx-auto"
					>
						{/* Badge */}
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.2 }}
							className="inline-flex items-center space-x-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 shadow-lg"
						>
							<SparklesIcon className="h-5 w-5 text-primary-500" />
							<span className="text-sm font-semibold text-gradient">
								AI-Powered Headline Analysis
							</span>
						</motion.div>

						{/* Main Heading */}
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 }}
							className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight"
						>
							Create Headlines That{' '}
							<span className="text-gradient">Drive Results</span>
						</motion.h1>

						{/* Subheading */}
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4 }}
							className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed"
						>
							Analyze, optimize, and generate powerful headlines for every platform.
							Powered by advanced AI and proven marketing strategies.
						</motion.p>

						{/* CTA Buttons */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.5 }}
							className="flex flex-col sm:flex-row gap-4 justify-center items-center"
						>
							<Link to="/headline-ai" className="btn-premium text-lg">
								Try Headline AI Free
							</Link>
							<Link to="/pricing" className="btn-outline-premium text-lg">
								View Pricing
							</Link>
						</motion.div>

						{/* Hero Image */}
						<motion.div
							initial={{ opacity: 0, y: 40 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.6, duration: 0.8 }}
							className="mt-16"
						>
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-premium blur-3xl opacity-20 rounded-3xl" />
								<img
									src="/saas_dashboard_modern.png"
									alt="Headline Studio Dashboard"
									className="relative rounded-2xl shadow-premium-lg w-full max-w-5xl mx-auto border border-gray-200/50 dark:border-gray-700/50"
								/>
							</div>
						</motion.div>
					</motion.div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
				<div className="container mx-auto px-4">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
						{stats.map((stat, index) => (
							<motion.div
								key={stat.label}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.1 }}
								className="text-center"
							>
								<div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
									{stat.value}
								</div>
								<div className="text-gray-600 dark:text-gray-400 font-medium">
									{stat.label}
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* Platform Showcase */}
			<section className="py-24 bg-gray-50 dark:bg-gray-950">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-16"
					>
						<h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
							Optimize for <span className="text-gradient">Every Platform</span>
						</h2>
						<p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
							Get platform-specific recommendations for maximum engagement across all channels
						</p>
					</motion.div>

					<motion.div
						variants={staggerContainer}
						initial="initial"
						whileInView="animate"
						viewport={{ once: true }}
						className="grid grid-cols-2 md:grid-cols-4 gap-6"
					>
						{platforms.map((platform, index) => (
							<motion.div
								key={platform.name}
								variants={fadeInUp}
								whileHover={{ scale: 1.05, y: -5 }}
								className="card-premium p-6 text-center cursor-pointer group"
							>
								<div className={`text-5xl mb-4 inline-block p-4 rounded-2xl bg-gradient-to-br ${platform.color}`}>
									<span className="filter drop-shadow-lg">{platform.icon}</span>
								</div>
								<h3 className="font-display font-semibold text-lg group-hover:text-gradient-hover">
									{platform.name}
								</h3>
							</motion.div>
						))}
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: 0.3 }}
						className="mt-12 text-center"
					>
						<img
							src="/multi_platform_optimization.png"
							alt="Multi-Platform Optimization"
							className="rounded-2xl shadow-premium-lg mx-auto max-w-4xl w-full border border-gray-200 dark:border-gray-800"
						/>
					</motion.div>
				</div>
			</section>

			{/* Features Grid */}
			<section className="py-24 bg-white dark:bg-gray-900">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-16"
					>
						<h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
							Powerful <span className="text-gradient">Features</span>
						</h2>
						<p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
							Everything you need to create compelling headlines that convert
						</p>
					</motion.div>

					<motion.div
						variants={staggerContainer}
						initial="initial"
						whileInView="animate"
						viewport={{ once: true }}
						className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
					>
						{features.map((feature, index) => (
							<motion.div
								key={feature.title}
								variants={fadeInUp}
								whileHover={{ y: -10 }}
								className="card-premium p-8 group"
							>
								<div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} text-white mb-6 shadow-lg group-hover:shadow-glow smooth-transition`}>
									{feature.icon}
								</div>
								<h3 className="text-xl font-display font-semibold mb-3 group-hover:text-gradient-hover smooth-transition">
									{feature.title}
								</h3>
								<p className="text-gray-600 dark:text-gray-400 leading-relaxed">
									{feature.description}
								</p>
							</motion.div>
						))}
					</motion.div>
				</div>
			</section>

			{/* Testimonials */}
			<section className="py-24 bg-gray-50 dark:bg-gray-950">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-16"
					>
						<h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
							Trusted by <span className="text-gradient">Content Creators</span>
						</h2>
						<p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
							See what our users have to say about their experience
						</p>
					</motion.div>

					<div className="grid md:grid-cols-3 gap-8">
						{testimonials.map((testimonial, index) => (
							<motion.div
								key={testimonial.name}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.1 }}
								whileHover={{ y: -10 }}
								className="card-premium p-8"
							>
								<div className="flex items-center mb-4">
									{[...Array(testimonial.rating)].map((_, i) => (
										<StarIcon
											key={i}
											className="h-5 w-5 text-amber-400 fill-amber-400"
										/>
									))}
								</div>
								<p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
									"{testimonial.content}"
								</p>
								<div className="flex items-center">
									<img
										src={testimonial.image}
										alt={testimonial.name}
										className="w-12 h-12 rounded-full object-cover mr-4"
									/>
									<div>
										<div className="font-semibold">{testimonial.name}</div>
										<div className="text-sm text-gray-600 dark:text-gray-400">
											{testimonial.role}
										</div>
									</div>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-24 bg-gradient-premium relative overflow-hidden">
				<div className="absolute inset-0 bg-grid-pattern opacity-10" />
				<div className="container mx-auto px-4 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center max-w-3xl mx-auto"
					>
						<h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
							Ready to Transform Your Headlines?
						</h2>
						<p className="text-xl text-white/90 mb-8">
							Join thousands of content creators who are already seeing amazing results
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Link
								to="/headline-ai"
								className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl smooth-transition"
							>
								Start Free Trial
							</Link>
							<Link
								to="/pricing"
								className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-xl smooth-transition"
							>
								View Pricing
							</Link>
						</div>
					</motion.div>
				</div>
			</section>
		</div>
	);
};
