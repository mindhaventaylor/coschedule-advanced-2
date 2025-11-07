import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { HeadlineAIPage } from './pages/HeadlineAIPage';
import { BrowserExtensionPage } from './pages/BrowserExtensionPage';
import { DashboardPage } from './pages/DashboardPage';
import AccountPage from './pages/AccountPage';
import HelpPage from './pages/HelpPage';
import SignUpPage from './pages/SignUpPage';
import SignInPage from './pages/SignInPage';
import './index.css';

function App() {
	return (
		<ThemeProvider>
			<Router>
				<div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 smooth-transition">
					<Navigation />
					<main className="flex-grow">
						<Routes>
							<Route path="/" element={<HomePage />} />
							<Route path="/pricing" element={<PricingPage />} />
							<Route path="/headline-ai" element={<HeadlineAIPage />} />
							<Route path="/browser-extension" element={<BrowserExtensionPage />} />
							<Route path="/dashboard" element={<DashboardPage />} />
							<Route path="/account" element={<AccountPage />} />
							<Route path="/help" element={<HelpPage />} />
							<Route path="/signup" element={<SignUpPage />} />
							<Route path="/signin" element={<SignInPage />} />
						</Routes>
					</main>
					<Footer />
				</div>
			</Router>
		</ThemeProvider>
	);
}

export default App;
