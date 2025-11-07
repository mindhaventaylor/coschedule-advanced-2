// @ts-nocheck
import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartBarIcon, DocumentTextIcon, TrophyIcon, ClockIcon } from '@heroicons/react/24/outline';

export const DashboardPage: React.FC = () => {
const stats = [
{ label: 'Headlines Analyzed', value: '247', change: '+12%', icon: <DocumentTextIcon className="h-8 w-8" /> },
{ label: 'Avg Score', value: '82', change: '+8%', icon: <TrophyIcon className="h-8 w-8" /> },
{ label: 'AI Generations', value: '156', change: '+24%', icon: <ChartBarIcon className="h-8 w-8" /> },
{ label: 'Credits Used', value: '428', change: '72 left', icon: <ClockIcon className="h-8 w-8" /> },
];

const scoreData = [
{ name: 'Mon', score: 75 },
{ name: 'Tue', score: 78 },
{ name: 'Wed', score: 82 },
{ name: 'Thu', score: 85 },
{ name: 'Fri', score: 88 },
{ name: 'Sat', score: 84 },
{ name: 'Sun', score: 90 },
];

const platformData = [
{ name: 'Blog', count: 45 },
{ name: 'Email', count: 38 },
{ name: 'Social', count: 32 },
{ name: 'YouTube', count: 28 },
];

const recentHeadlines = [
{ text: 'How to Create Amazing Headlines in 2025', score: 92, platform: 'Blog', date: '2 hours ago' },
{ text: '10 Proven Strategies for Better Engagement', score: 88, platform: 'Email', date: '5 hours ago' },
{ text: 'The Ultimate Guide to Content Marketing', score: 85, platform: 'Social', date: '1 day ago' },
{ text: 'Master SEO with These Simple Tips', score: 90, platform: 'Blog', date: '1 day ago' },
{ text: 'Revolutionary Approach to Digital Marketing', score: 87, platform: 'YouTube', date: '2 days ago' },
];

return (
<div className="py-16">
<section className="container mx-auto px-4 mb-12">
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
>
<h1 className="text-4xl md:text-5xl font-display font-bold mb-2">
Analytics <span className="text-gradient">Dashboard</span>
</h1>
<p className="text-gray-600 dark:text-gray-400">
Track your headline performance and insights
</p>
</motion.div>
</section>

<section className="container mx-auto px-4 mb-12">
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
{stats.map((stat, index) => (
<motion.div
key={stat.label}
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: index * 0.1 }}
className="card-premium p-6"
>
<div className="flex items-start justify-between mb-4">
<div className="p-3 rounded-xl bg-gradient-premium text-white">
{stat.icon}
</div>
<span className="text-success text-sm font-semibold">{stat.change}</span>
</div>
<div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
<div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
</motion.div>
))}
</div>
</section>

<section className="container mx-auto px-4 mb-12">
<div className="grid lg:grid-cols-2 gap-8">
<motion.div
initial={{ opacity: 0, x: -20 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
className="card-premium p-6"
>
<h3 className="text-xl font-bold mb-6">Score Trend</h3>
<ResponsiveContainer width="100%" height={250}>
<LineChart data={scoreData}>
<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
<XAxis dataKey="name" stroke="#6b7280" />
<YAxis stroke="#6b7280" />
<Tooltip />
<Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} />
</LineChart>
</ResponsiveContainer>
</motion.div>

<motion.div
initial={{ opacity: 0, x: 20 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
className="card-premium p-6"
>
<h3 className="text-xl font-bold mb-6">Platform Distribution</h3>
<ResponsiveContainer width="100%" height={250}>
<BarChart data={platformData}>
<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
<XAxis dataKey="name" stroke="#6b7280" />
<YAxis stroke="#6b7280" />
<Tooltip />
<Bar dataKey="count" fill="#a855f7" radius={[8, 8, 0, 0]} />
</BarChart>
</ResponsiveContainer>
</motion.div>
</div>
</section>

<section className="container mx-auto px-4">
<motion.div
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
className="card-premium p-6"
>
<h3 className="text-xl font-bold mb-6">Recent Headlines</h3>
<div className="space-y-4">
{recentHeadlines.map((headline, index) => (
<div
key={index}
className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 smooth-transition"
>
<div className="flex-1">
<h4 className="font-semibold mb-1">{headline.text}</h4>
<div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
<span>{headline.platform}</span>
<span>•</span>
<span>{headline.date}</span>
</div>
</div>
<div className="text-2xl font-bold text-gradient ml-4">
{headline.score}
</div>
</div>
))}
</div>
</motion.div>
</section>
</div>
);
};
