import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import {
	Bars3Icon,
	XMarkIcon,
	SunIcon,
	MoonIcon,
	SparklesIcon,
} from '@heroicons/react/24/outline';

export const Navigation: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);
	const { theme, toggleTheme } = useTheme();
	const location = useLocation();

	const navItems = [
		{ name: 'Home', path: '/' },
		{ name: 'Pricing', path: '/pricing' },
		{ name: 'Headline AI', path: '/headline-ai' },
		{ name: 'Extension', path: '/browser-extension' },
		{ name: 'Dashboard', path: '/dashboard' },
		{ name: 'Help', path: '/help' },
	];

	const isActive = (path: string) => location.pathname === path;

	return (
		<nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 smooth-transition">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-2 group">
						<div className="relative">
							<SparklesIcon className="h-8 w-8 text-primary-500 group-hover:text-primary-600 smooth-transition" />
							<div className="absolute inset-0 bg-primary-500 blur-lg opacity-0 group-hover:opacity-30 smooth-transition" />
						</div>
						<span className="text-xl font-display font-bold text-gradient">
							Headline Studio
						</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-1">
						{navItems.map((item) => (
							<Link
								key={item.path}
								to={item.path}
								className={`px-4 py-2 rounded-lg font-medium smooth-transition relative ${
									isActive(item.path)
										? 'text-primary-600 dark:text-primary-400'
										: 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
								}`}
							>
								{item.name}
								{isActive(item.path) && (
									<motion.div
										layoutId="activeTab"
										className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-premium"
										transition={{ type: 'spring', duration: 0.5 }}
									/>
								)}
							</Link>
						))}
					</div>

					{/* Actions */}
					<div className="flex items-center space-x-3">
						{/* Theme Toggle */}
						<button
							onClick={toggleTheme}
							className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 smooth-transition"
							aria-label="Toggle theme"
						>
							{theme === 'light' ? (
								<MoonIcon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
							) : (
								<SunIcon className="h-5 w-5 text-gray-300" />
							)}
						</button>

						{/* Sign In Button */}
						<Link
							to="/account"
							className="hidden md:block btn-outline-premium text-sm"
						>
							Sign In
						</Link>

						{/* Get Started Button */}
						<Link to="/pricing" className="hidden md:block btn-premium text-sm">
							Get Started
						</Link>

						{/* Mobile Menu Button */}
						<button
							onClick={() => setIsOpen(!isOpen)}
							className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 smooth-transition"
							aria-label="Toggle menu"
						>
							{isOpen ? (
								<XMarkIcon className="h-6 w-6" />
							) : (
								<Bars3Icon className="h-6 w-6" />
							)}
						</button>
					</div>
				</div>

				{/* Mobile Menu */}
				<AnimatePresence>
					{isOpen && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: 'auto' }}
							exit={{ opacity: 0, height: 0 }}
							transition={{ duration: 0.3 }}
							className="md:hidden overflow-hidden"
						>
							<div className="py-4 space-y-2">
								{navItems.map((item) => (
									<Link
										key={item.path}
										to={item.path}
										onClick={() => setIsOpen(false)}
										className={`block px-4 py-3 rounded-lg font-medium smooth-transition ${
											isActive(item.path)
												? 'bg-gradient-premium text-white'
												: 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
										}`}
									>
										{item.name}
									</Link>
								))}
								<div className="pt-4 space-y-2">
									<Link
										to="/account"
										onClick={() => setIsOpen(false)}
										className="block w-full btn-outline-premium text-center"
									>
										Sign In
									</Link>
									<Link
										to="/pricing"
										onClick={() => setIsOpen(false)}
										className="block w-full btn-premium text-center"
									>
										Get Started
									</Link>
								</div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</nav>
	);
};
