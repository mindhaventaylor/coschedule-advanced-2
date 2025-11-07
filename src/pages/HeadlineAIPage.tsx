// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
SparklesIcon,
ChartBarIcon,
ArrowPathIcon,
ClipboardDocumentIcon,
} from '@heroicons/react/24/outline';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface AnalysisResult {
score: number;
seoScore: number;
clarity: number;
skimmability: number;
wordBalance: {
power: number;
emotional: number;
common: number;
uncommon: number;
};
characterCount: number;
wordCount: number;
}

export const HeadlineAIPage: React.FC = () => {
const [headline, setHeadline] = useState('');
const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
const [aiHeadlines, setAIHeadlines] = useState<Array<{ text: string; score: number }>>([]);
const [isGenerating, setIsGenerating] = useState(false);
const [isAnalyzing, setIsAnalyzing] = useState(false);

// Real-time analysis
useEffect(() => {
if (headline.trim()) {
setIsAnalyzing(true);
const timer = setTimeout(() => {
analyzeHeadline(headline);
setIsAnalyzing(false);
}, 500);
return () => clearTimeout(timer);
} else {
setAnalysis(null);
}
}, [headline]);

const analyzeHeadline = (text: string) => {
const words = text.trim().split(/\s+/);
const wordCount = words.length;
const charCount = text.length;

// Power words detection
const powerWords = ['amazing', 'essential', 'incredible', 'revolutionary', 'proven', 'ultimate', 'guaranteed'];
const emotionalWords = ['shocking', 'heartbreaking', 'inspiring', 'devastating', 'exciting'];
const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for'];

const power = words.filter(w => powerWords.some(pw => w.toLowerCase().includes(pw))).length;
const emotional = words.filter(w => emotionalWords.some(ew => w.toLowerCase().includes(ew))).length;
const common = words.filter(w => commonWords.includes(w.toLowerCase())).length;
const uncommon = wordCount - common;

// Scoring algorithm
const lengthScore = Math.min((charCount / 60) * 100, 100);
const wordScore = wordCount >= 5 && wordCount <= 12 ? 100 : Math.max(0, 100 - Math.abs(wordCount - 8) * 10);
const powerScore = (power + emotional) * 20;

const seoScore = Math.min(lengthScore * 0.4 + wordScore * 0.6, 100);
const clarity = Math.min(100 - (uncommon / wordCount) * 30 + wordScore * 0.5, 100);
const skimmability = Math.min(100 - (charCount / 100) * 50 + wordScore * 0.7, 100);
const finalScore = (seoScore * 0.3 + clarity * 0.3 + skimmability * 0.2 + powerScore * 0.2);

setAnalysis({
score: Math.min(Math.round(finalScore), 100),
seoScore: Math.round(seoScore),
clarity: Math.round(clarity),
skimmability: Math.round(skimmability),
wordBalance: { power, emotional, common, uncommon },
characterCount: charCount,
wordCount,
});
};

const generateAIHeadlines = async () => {
setIsGenerating(true);
await new Promise(resolve => setTimeout(resolve, 2000));

const variations = [
`${headline} - The Ultimate Guide`,
`How to ${headline} in 2025`,
`${headline}: Everything You Need to Know`,
`The Complete ${headline} Strategy`,
`${headline} That Actually Works`,
`10 Proven Ways to ${headline}`,
`${headline}: Expert Tips and Tricks`,
`Master ${headline} Like a Pro`,
`${headline} Made Simple`,
`${headline}: A Step-by-Step Guide`,
`Why ${headline} is Changing Everything`,
`The Truth About ${headline}`,
];

const generated = variations.map(text => ({
text,
score: Math.floor(Math.random() * 30) + 70,
})).sort((a, b) => b.score - a.score);

setAIHeadlines(generated);
setIsGenerating(false);
};

const copyToClipboard = (text: string) => {
navigator.clipboard.writeText(text);
alert('Copied to clipboard!');
};

const getScoreColor = (score: number) => {
if (score >= 80) return 'text-success';
if (score >= 60) return 'text-amber-500';
return 'text-danger';
};

const getScoreGradient = (score: number) => {
if (score >= 80) return 'from-success to-emerald-600';
if (score >= 60) return 'from-amber-500 to-orange-600';
return 'from-danger to-red-600';
};

return (
<div className="py-16">
{/* Header */}
<section className="container mx-auto px-4 mb-12">
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="text-center max-w-3xl mx-auto"
>
<h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
AI-Powered <span className="text-gradient">Headline Analyzer</span>
</h1>
<p className="text-xl text-gray-600 dark:text-gray-400">
Get instant feedback and generate dozens of variations with our advanced AI
</p>
</motion.div>
</section>

{/* Main Interface */}
<section className="container mx-auto px-4 mb-16">
<div className="max-w-4xl mx-auto">
{/* Input Area */}
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.2 }}
className="card-premium p-8 mb-8"
>
<label className="block text-lg font-semibold mb-4">
Enter Your Headline
</label>
<textarea
value={headline}
onChange={(e) => setHeadline(e.target.value)}
placeholder="Type your headline here..."
className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 focus:border-primary-500 focus:outline-none dark:bg-gray-800 smooth-transition resize-none"
rows={3}
maxLength={200}
/>
<div className="flex justify-between items-center mt-2 text-sm text-gray-600 dark:text-gray-400">
<span>{headline.length}/200 characters</span>
<span>{headline.trim().split(/\s+/).filter(w => w).length} words</span>
</div>

<div className="flex flex-wrap gap-4 mt-6">
<button
onClick={() => setHeadline('')}
className="btn-outline-premium"
>
Clear
</button>
<button
onClick={generateAIHeadlines}
disabled={!headline.trim() || isGenerating}
className="btn-premium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
>
{isGenerating ? (
<>
<ArrowPathIcon className="h-5 w-5 animate-spin" />
Generating...
</>
) : (
<>
<SparklesIcon className="h-5 w-5" />
Generate AI Variations
</>
)}
</button>
</div>
</motion.div>

{/* Analysis Results */}
{analysis && (
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="space-y-6"
>
{/* Overall Score */}
<div className="card-premium p-8">
<div className="text-center mb-6">
<h2 className="text-2xl font-display font-bold mb-4">
Headline Score
</h2>
<div className="relative inline-block">
<div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-400 p-1 shadow-glow">
<div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
<div className={`text-5xl font-display font-bold ${getScoreColor(analysis.score)}`}>
{analysis.score}
</div>
</div>
</div>
</div>
</div>

{/* Metrics Grid */}
<div className="grid grid-cols-3 gap-4">
<div className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
<div className={`text-3xl font-bold ${getScoreColor(analysis.seoScore)}`}>
{analysis.seoScore}
</div>
<div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
SEO Score
</div>
</div>
<div className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
<div className={`text-3xl font-bold ${getScoreColor(analysis.clarity)}`}>
{analysis.clarity}
</div>
<div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
Clarity
</div>
</div>
<div className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
<div className={`text-3xl font-bold ${getScoreColor(analysis.skimmability)}`}>
{analysis.skimmability}
</div>
<div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
Skimmability
</div>
</div>
</div>
</div>

{/* Word Balance */}
<div className="card-premium p-8">
<h3 className="text-xl font-display font-bold mb-6 flex items-center">
<ChartBarIcon className="h-6 w-6 mr-2 text-primary-500" />
Word Balance Analysis
</h3>
<div className="grid md:grid-cols-2 gap-8">
<div>
<ResponsiveContainer width="100%" height={200}>
<PieChart>
<Pie
data={[
{ name: 'Power Words', value: analysis.wordBalance.power || 1 },
{ name: 'Emotional Words', value: analysis.wordBalance.emotional || 1 },
{ name: 'Common Words', value: analysis.wordBalance.common || 1 },
{ name: 'Uncommon Words', value: analysis.wordBalance.uncommon || 1 },
]}
cx="50%"
cy="50%"
outerRadius={80}
dataKey="value"
label
>
<Cell fill="#6366f1" />
<Cell fill="#a855f7" />
<Cell fill="#22d3ee" />
<Cell fill="#10b981" />
</Pie>
<Tooltip />
</PieChart>
</ResponsiveContainer>
</div>
<div className="space-y-4">
<div>
<div className="flex justify-between mb-1">
<span className="text-sm font-medium">Power Words</span>
<span className="text-sm text-primary-500">{analysis.wordBalance.power}</span>
</div>
<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
<div
className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
style={{ width: `${(analysis.wordBalance.power / analysis.wordCount) * 100}%` }}
/>
</div>
</div>
<div>
<div className="flex justify-between mb-1">
<span className="text-sm font-medium">Emotional Words</span>
<span className="text-sm text-secondary-500">{analysis.wordBalance.emotional}</span>
</div>
<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
<div
className="bg-gradient-to-r from-secondary-500 to-secondary-600 h-2 rounded-full"
style={{ width: `${(analysis.wordBalance.emotional / analysis.wordCount) * 100}%` }}
/>
</div>
</div>
<div>
<div className="flex justify-between mb-1">
<span className="text-sm font-medium">Common Words</span>
<span className="text-sm text-accent-400">{analysis.wordBalance.common}</span>
</div>
<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
<div
className="bg-gradient-to-r from-accent-400 to-accent-500 h-2 rounded-full"
style={{ width: `${(analysis.wordBalance.common / analysis.wordCount) * 100}%` }}
/>
</div>
</div>
<div>
<div className="flex justify-between mb-1">
<span className="text-sm font-medium">Uncommon Words</span>
<span className="text-sm text-success">{analysis.wordBalance.uncommon}</span>
</div>
<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
<div
className="bg-gradient-to-r from-success to-emerald-600 h-2 rounded-full"
style={{ width: `${(analysis.wordBalance.uncommon / analysis.wordCount) * 100}%` }}
/>
</div>
</div>
</div>
</div>
</div>
</motion.div>
)}

{/* AI Generated Headlines */}
{aiHeadlines.length > 0 && (
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="card-premium p-8 mt-8"
>
<h3 className="text-2xl font-display font-bold mb-6 flex items-center">
<SparklesIcon className="h-7 w-7 mr-2 text-primary-500" />
AI-Generated Variations
</h3>
<div className="space-y-3">
{aiHeadlines.map((item, index) => (
<motion.div
key={index}
initial={{ opacity: 0, x: -20 }}
animate={{ opacity: 1, x: 0 }}
transition={{ delay: index * 0.05 }}
className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 smooth-transition group"
>
<div className="flex-1">
<p className="font-medium">{item.text}</p>
<div className="flex items-center gap-2 mt-1">
<span className="text-sm text-gray-600 dark:text-gray-400">
Score:
</span>
<span className={`text-sm font-bold ${getScoreColor(item.score)}`}>
{item.score}
</span>
</div>
</div>
<button
onClick={() => copyToClipboard(item.text)}
className="ml-4 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 smooth-transition opacity-0 group-hover:opacity-100"
>
<ClipboardDocumentIcon className="h-5 w-5" />
</button>
</motion.div>
))}
</div>
</motion.div>
)}
</div>
</section>

{/* Feature Images */}
<section className="container mx-auto px-4">
<div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
<motion.img
initial={{ opacity: 0, x: -20 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
src="/ai_headline_generation.png"
alt="AI Headline Generation"
className="rounded-2xl shadow-premium-lg"
/>
<motion.img
initial={{ opacity: 0, x: 20 }}
whileInView={{ opacity: 1, x: 0 }}
viewport={{ once: true }}
src="/headline_scoring_visualization.png"
alt="Headline Scoring"
className="rounded-2xl shadow-premium-lg"
/>
</div>
</section>
</div>
);
};
