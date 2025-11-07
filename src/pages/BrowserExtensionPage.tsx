import React from 'react';
import { motion } from 'framer-motion';
import { PuzzlePieceIcon, CheckCircleIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

export const BrowserExtensionPage: React.FC = () => {
const browsers = [
{ name: 'Chrome', icon: '🌐', supported: true },
{ name: 'Firefox', icon: '🦊', supported: true },
{ name: 'Edge', icon: '🌊', supported: true },
{ name: 'Safari', icon: '🧭', supported: false },
];

const features = [
'Analyze headlines on any webpage',
'One-click optimization',
'Platform-specific suggestions',
'Real-time score updates',
'Save and sync across devices',
'Quick copy to clipboard',
];

return (
<div className="py-16">
<section className="container mx-auto px-4 mb-16">
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="text-center max-w-3xl mx-auto"
>
<h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
Browser <span className="text-gradient">Extension</span>
</h1>
<p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
Optimize headlines anywhere on the web with our powerful browser extension
</p>
</motion.div>
</section>

<section className="container mx-auto px-4 mb-16">
<div className="max-w-5xl mx-auto">
<motion.img
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
src="/browser_extension_interface.png"
alt="Browser Extension Interface"
className="rounded-2xl shadow-premium-lg mb-12"
/>
</div>
</section>

<section className="container mx-auto px-4 mb-16">
<div className="max-w-4xl mx-auto">
<h2 className="text-3xl font-display font-bold text-center mb-12">
Supported <span className="text-gradient">Browsers</span>
</h2>
<div className="grid md:grid-cols-4 gap-6">
{browsers.map((browser, index) => (
<motion.div
key={browser.name}
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ delay: index * 0.1 }}
className={`card-premium p-6 text-center ${
!browser.supported && 'opacity-50'
}`}
>
<div className="text-5xl mb-4">{browser.icon}</div>
<h3 className="font-semibold mb-2">{browser.name}</h3>
{browser.supported ? (
<span className="text-success text-sm">Supported</span>
) : (
<span className="text-gray-400 text-sm">Coming Soon</span>
)}
</motion.div>
))}
</div>
</div>
</section>

<section className="py-16 bg-gray-50 dark:bg-gray-950">
<div className="container mx-auto px-4">
<div className="max-w-4xl mx-auto">
<h2 className="text-3xl font-display font-bold text-center mb-12">
Extension <span className="text-gradient">Features</span>
</h2>
<div className="grid md:grid-cols-2 gap-6">
{features.map((feature, index) => (
<motion.div
key={feature}
initial={{ opacity: 0, x: -20 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
transition={{ delay: index * 0.1 }}
className="flex items-start card-premium p-6"
>
<CheckCircleIcon className="h-6 w-6 text-success flex-shrink-0 mr-4 mt-1" />
<span className="text-lg">{feature}</span>
</motion.div>
))}
</div>
</div>
</div>
</section>

<section className="py-16">
<div className="container mx-auto px-4 text-center">
<h2 className="text-3xl font-display font-bold mb-8">
Install the Extension
</h2>
<button className="btn-premium text-lg inline-flex items-center gap-2">
<ArrowDownTrayIcon className="h-6 w-6" />
Download for Chrome
</button>
</div>
</section>
</div>
);
};
