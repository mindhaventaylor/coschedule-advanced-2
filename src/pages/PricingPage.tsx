import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
	CheckCircleIcon,
	SparklesIcon,
	RocketLaunchIcon,
	BuildingOfficeIcon,
} from '@heroicons/react/24/outline';

export const PricingPage: React.FC = () => {
	const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

	const plans = [
		{
			name: 'Free',
			icon: <SparklesIcon className="h-8 w-8" />,
			price: { monthly: 0, yearly: 0 },
			description: 'Perfect for trying out Headline Studio',
			features: [
				'10 headline analyses per month',
				'Basic scoring metrics',
				'Word balance analysis',
				'Email support',
				'Community access',
			],
			cta: 'Get Started',
			popular: false,
			gradient: 'from-gray-500 to-gray-600',
		},
		{
			name: 'Pro',
			icon: <RocketLaunchIcon className="h-8 w-8" />,
			price: { monthly: 29, yearly: 290 },
			description: 'For serious content creators',
			features: [
				'Unlimited headline analyses',
				'AI headline generation',
				'Advanced SEO insights',
				'Multi-platform optimization',
				'Browser extension',
				'Priority support',
				'Analytics dashboard',
				'Team collaboration',
			],
			cta: 'Start Free Trial',
			popular: true,
			gradient: 'from-primary-500 to-secondary-500',
		},
		{
			name: 'Enterprise',
			icon: <BuildingOfficeIcon className="h-8 w-8" />,
			price: { monthly: 99, yearly: 990 },
			description: 'For teams and organizations',
			features: [
				'Everything in Pro',
				'Unlimited team members',
				'Custom integrations',
				'Dedicated account manager',
				'Advanced analytics',
				'Custom training',
				'SLA guarantee',
				'White-label option',
			],
			cta: 'Contact Sales',
			popular: false,
			gradient: 'from-secondary-500 to-accent-400',
		},
	];

	const faqs = [
		{
			question: 'How does the free trial work?',
			answer: 'You get 14 days of full Pro access with no credit card required. After the trial, you can choose to upgrade or continue with the free plan.',
		},
		{
			question: 'Can I change plans later?',
			answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we prorate billing accordingly.',
		},
		{
			question: 'What platforms do you support?',
			answer: 'We support YouTube, Instagram, TikTok, Email, Blog posts, LinkedIn, Facebook, and Twitter, with more platforms being added regularly.',
		},
		{
			question: 'Is there a limit on team members?',
			answer: 'The Free and Pro plans support up to 5 team members. Enterprise plans have unlimited team members.',
		},
		{
			question: 'Do you offer refunds?',
			answer: 'Yes! We offer a 30-day money-back guarantee if you are not satisfied with your purchase.',
		},
		{
			question: 'How does the AI headline generation work?',
			answer: 'Our AI analyzes millions of successful headlines to generate variations optimized for engagement, SEO, and platform-specific best practices.',
		},
	];

	const [openFAQ, setOpenFAQ] = useState<number | null>(null);

	return (
		<div className="py-16">
			{/* Header */}
			<section className="container mx-auto px-4 mb-16">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-center max-w-3xl mx-auto"
				>
					<h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
						Simple, <span className="text-gradient">Transparent Pricing</span>
					</h1>
					<p className="text-xl text-gray-600 dark:text-gray-400">
						Choose the perfect plan for your content creation needs
					</p>
				</motion.div>

				{/* Billing Toggle */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.2 }}
					className="flex justify-center items-center gap-4 mt-8"
				>
					<span
						className={`font-semibold ${
							billingCycle === 'monthly'
								? 'text-primary-600 dark:text-primary-400'
								: 'text-gray-500'
						}`}
					>
						Monthly
					</span>
					<button
						onClick={() =>
							setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')
						}
						className="relative inline-flex h-8 w-14 items-center rounded-full bg-gradient-premium smooth-transition"
					>
						<motion.span
							layout
							className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg"
							style={{
								marginLeft: billingCycle === 'yearly' ? '28px' : '4px',
							}}
							transition={{ type: 'spring', stiffness: 500, damping: 30 }}
						/>
					</button>
					<span
						className={`font-semibold ${
							billingCycle === 'yearly'
								? 'text-primary-600 dark:text-primary-400'
								: 'text-gray-500'
						}`}
					>
						Yearly
						<span className="ml-2 text-xs bg-success text-white px-2 py-1 rounded-full">
							Save 17%
						</span>
					</span>
				</motion.div>
			</section>

			{/* Pricing Cards */}
			<section className="container mx-auto px-4 mb-24">
				<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
					{plans.map((plan, index) => (
						<motion.div
							key={plan.name}
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1 }}
							whileHover={{ y: -10 }}
							className={`relative ${
								plan.popular
									? 'md:-mt-4 md:mb-4 shadow-premium-lg'
									: 'shadow-premium'
							}`}
						>
							{plan.popular && (
								<div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
									<span className="bg-gradient-premium text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
										Most Popular
									</span>
								</div>
							)}

							<div
								className={`card-premium p-8 h-full ${
									plan.popular ? 'border-2 border-primary-500' : ''
								}`}
							>
								{/* Icon */}
								<div
									className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${plan.gradient} text-white mb-6`}
								>
									{plan.icon}
								</div>

								{/* Plan Name */}
								<h3 className="text-2xl font-display font-bold mb-2">
									{plan.name}
								</h3>
								<p className="text-gray-600 dark:text-gray-400 mb-6">
									{plan.description}
								</p>

								{/* Price */}
								<div className="mb-6">
									<div className="flex items-baseline">
										<span className="text-5xl font-display font-bold text-gradient">
											${plan.price[billingCycle]}
										</span>
										{plan.price[billingCycle] > 0 && (
											<span className="text-gray-600 dark:text-gray-400 ml-2">
												/{billingCycle === 'monthly' ? 'mo' : 'yr'}
											</span>
										)}
									</div>
									{billingCycle === 'yearly' && plan.price.yearly > 0 && (
										<p className="text-sm text-gray-500 mt-1">
											${(plan.price.yearly / 12).toFixed(0)} per month
										</p>
									)}
								</div>

								{/* CTA Button */}
								<Link
									to={plan.name === 'Enterprise' ? '/help' : '/headline-ai'}
									className={`block w-full text-center mb-8 ${
										plan.popular
											? 'btn-premium'
											: 'btn-outline-premium'
									}`}
								>
									{plan.cta}
								</Link>

								{/* Features */}
								<ul className="space-y-4">
									{plan.features.map((feature) => (
										<li key={feature} className="flex items-start">
											<CheckCircleIcon className="h-6 w-6 text-success flex-shrink-0 mr-3" />
											<span className="text-gray-700 dark:text-gray-300">
												{feature}
											</span>
										</li>
									))}
								</ul>
							</div>
						</motion.div>
					))}
				</div>
			</section>

			{/* Credit System Explanation */}
			<section className="py-16 bg-gray-50 dark:bg-gray-950">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-12"
					>
						<h2 className="text-4xl font-display font-bold mb-4">
							How <span className="text-gradient">Credits</span> Work
						</h2>
						<p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
							Simple and transparent pricing with no hidden fees
						</p>
					</motion.div>

					<div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
						{[
							{
								title: 'Headline Analysis',
								credit: '1 Credit',
								description: 'Get detailed scoring and optimization suggestions',
							},
							{
								title: 'AI Generation',
								credit: '3 Credits',
								description: 'Generate 12+ headline variations with AI',
							},
							{
								title: 'Platform Optimization',
								credit: 'Free',
								description: 'Included with every analysis at no extra cost',
							},
						].map((item, index) => (
							<motion.div
								key={item.title}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.1 }}
								className="card-premium p-6 text-center"
							>
								<div className="text-3xl font-bold text-gradient mb-2">
									{item.credit}
								</div>
								<h3 className="font-display font-semibold text-lg mb-2">
									{item.title}
								</h3>
								<p className="text-gray-600 dark:text-gray-400 text-sm">
									{item.description}
								</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-16">
				<div className="container mx-auto px-4 max-w-3xl">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-center mb-12"
					>
						<h2 className="text-4xl font-display font-bold mb-4">
							Frequently Asked <span className="text-gradient">Questions</span>
						</h2>
					</motion.div>

					<div className="space-y-4">
						{faqs.map((faq, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.05 }}
								className="card-premium overflow-hidden"
							>
								<button
									onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
									className="w-full px-6 py-4 text-left flex justify-between items-center"
								>
									<span className="font-semibold text-lg">{faq.question}</span>
									<motion.div
										animate={{ rotate: openFAQ === index ? 180 : 0 }}
										transition={{ duration: 0.3 }}
									>
										<svg
											className="w-5 h-5"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M19 9l-7 7-7-7"
											/>
										</svg>
									</motion.div>
								</button>
								<motion.div
									initial={false}
									animate={{
										height: openFAQ === index ? 'auto' : 0,
										opacity: openFAQ === index ? 1 : 0,
									}}
									transition={{ duration: 0.3 }}
									className="overflow-hidden"
								>
									<div className="px-6 pb-4 text-gray-600 dark:text-gray-400">
										{faq.answer}
									</div>
								</motion.div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-16 bg-gradient-premium">
				<div className="container mx-auto px-4 text-center">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="max-w-2xl mx-auto"
					>
						<h2 className="text-4xl font-display font-bold text-white mb-6">
							Start Your Free Trial Today
						</h2>
						<p className="text-xl text-white/90 mb-8">
							No credit card required. Cancel anytime.
						</p>
						<Link
							to="/headline-ai"
							className="inline-block bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl smooth-transition"
						>
							Get Started Free
						</Link>
					</motion.div>
				</div>
			</section>
		</div>
	);
};
