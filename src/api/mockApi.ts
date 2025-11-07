// Mock API for Headline Analysis and AI Generation
// In production, these would call real backend endpoints

import {
  calculateOverallScore,
  calculateAllPlatformScores,
  getHeadlineRecommendations,
  generateHeadlineVariations,
  analyzeWordBalance,
  type HeadlineScore,
} from '../utils/headlineScoring';

// Simulated API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface AnalysisResult {
  headline: string;
  scores: HeadlineScore;
  platformScores: { [platform: string]: number };
  recommendations: string[];
  wordBalance: {
    common: number;
    uncommon: number;
    emotional: number;
    power: number;
  };
  timestamp: string;
}

export interface AIGenerationResult {
  variations: Array<{
    headline: string;
    score: number;
    platform?: string;
  }>;
  creditsUsed: number;
  timestamp: string;
}

export interface HeadlineHistory {
  id: string;
  headline: string;
  score: number;
  platform: string;
  createdAt: string;
  performance?: {
    clicks: number;
    impressions: number;
    ctr: number;
  };
}

// Analyze a single headline
export async function analyzeHeadline(headline: string): Promise<AnalysisResult> {
  await delay(500); // Simulate API call

  const scores = calculateOverallScore(headline);
  const platformScores = calculateAllPlatformScores(headline);
  const recommendations = getHeadlineRecommendations(headline);
  const wordBalance = analyzeWordBalance(headline);

  return {
    headline,
    scores,
    platformScores,
    recommendations,
    wordBalance,
    timestamp: new Date().toISOString(),
  };
}

// Generate AI headline variations
export async function generateAIHeadlines(
  prompt: string,
  platform?: string,
  count: number = 5
): Promise<AIGenerationResult> {
  await delay(1500); // Simulate AI processing

  // Generate variations using the utility function
  const baseVariations = generateHeadlineVariations(prompt, count);

  // Score each variation
  const variations = baseVariations.map((headline) => {
    const score = platform
      ? calculateAllPlatformScores(headline)[platform]
      : calculateOverallScore(headline).overall;

    return {
      headline,
      score,
      platform,
    };
  });

  // Sort by score (highest first)
  variations.sort((a, b) => b.score - a.score);

  return {
    variations,
    creditsUsed: 1,
    timestamp: new Date().toISOString(),
  };
}

// Get headline history (mock data)
export async function getHeadlineHistory(limit: number = 20): Promise<HeadlineHistory[]> {
  await delay(300);

  const mockHistory: HeadlineHistory[] = [
    {
      id: '1',
      headline: '10 Proven Strategies to Boost Your Email Open Rates in 2025',
      score: 87,
      platform: 'email',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      performance: {
        clicks: 1234,
        impressions: 5678,
        ctr: 21.7,
      },
    },
    {
      id: '2',
      headline: 'How AI is Transforming Content Marketing: A Complete Guide',
      score: 92,
      platform: 'blog',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      performance: {
        clicks: 2345,
        impressions: 8901,
        ctr: 26.3,
      },
    },
    {
      id: '3',
      headline: 'Why Your Social Media Strategy is Failing (And How to Fix It)',
      score: 85,
      platform: 'linkedin',
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
      performance: {
        clicks: 987,
        impressions: 4321,
        ctr: 22.8,
      },
    },
    {
      id: '4',
      headline: 'The Ultimate SEO Checklist for 2025: 25 Must-Have Tactics',
      score: 94,
      platform: 'blog',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
      performance: {
        clicks: 3456,
        impressions: 12345,
        ctr: 28.0,
      },
    },
    {
      id: '5',
      headline: 'Master Instagram Reels in 30 Days: A Step-by-Step Guide',
      score: 88,
      platform: 'instagram',
      createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
      performance: {
        clicks: 1876,
        impressions: 6789,
        ctr: 27.6,
      },
    },
    {
      id: '6',
      headline: 'LinkedIn Algorithm Secrets: How to Get More Visibility',
      score: 83,
      platform: 'linkedin',
      createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
      performance: {
        clicks: 1234,
        impressions: 5432,
        ctr: 22.7,
      },
    },
    {
      id: '7',
      headline: '5 Content Marketing Mistakes That Are Costing You Sales',
      score: 90,
      platform: 'facebook',
      createdAt: new Date(Date.now() - 86400000 * 18).toISOString(),
      performance: {
        clicks: 2109,
        impressions: 7654,
        ctr: 27.5,
      },
    },
    {
      id: '8',
      headline: 'The Psychology Behind Viral Headlines: What Really Works',
      score: 89,
      platform: 'blog',
      createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
      performance: {
        clicks: 2987,
        impressions: 9876,
        ctr: 30.2,
      },
    },
  ];

  return mockHistory.slice(0, limit);
}

// Save headline to history
export async function saveHeadline(
  headline: string,
  platform: string,
  score: number
): Promise<HeadlineHistory> {
  await delay(200);

  return {
    id: Math.random().toString(36).substring(7),
    headline,
    score,
    platform,
    createdAt: new Date().toISOString(),
  };
}

// Get user analytics (mock data)
export async function getUserAnalytics(): Promise<{
  totalHeadlines: number;
  averageScore: number;
  creditsRemaining: number;
  topPlatform: string;
  weeklyProgress: Array<{ date: string; count: number; avgScore: number }>;
}> {
  await delay(400);

  return {
    totalHeadlines: 47,
    averageScore: 86,
    creditsRemaining: 150,
    topPlatform: 'blog',
    weeklyProgress: [
      { date: '2025-10-29', count: 5, avgScore: 82 },
      { date: '2025-10-30', count: 8, avgScore: 85 },
      { date: '2025-10-31', count: 6, avgScore: 88 },
      { date: '2025-11-01', count: 9, avgScore: 87 },
      { date: '2025-11-02', count: 7, avgScore: 84 },
      { date: '2025-11-03', count: 10, avgScore: 89 },
      { date: '2025-11-04', count: 12, avgScore: 91 },
    ],
  };
}

// Purchase credits
export async function purchaseCredits(amount: number, price: number): Promise<{
  success: boolean;
  newBalance: number;
  transactionId: string;
}> {
  await delay(1000);

  return {
    success: true,
    newBalance: 150 + amount,
    transactionId: `txn_${Math.random().toString(36).substring(7)}`,
  };
}

// Export mock user data
export const mockUser = {
  id: 'user_123',
  name: 'John Doe',
  email: 'john.doe@example.com',
  plan: 'pro',
  credits: 150,
  joinedAt: '2025-01-15',
};

// Platform configurations
export const platformConfigs = {
  twitter: {
    name: 'Twitter/X',
    icon: '🐦',
    color: 'from-sky-500 to-blue-600',
    optimalLength: { min: 50, max: 100 },
    tips: ['Keep it under 100 characters', 'Use hashtags strategically', 'Numbers perform well'],
  },
  linkedin: {
    name: 'LinkedIn',
    icon: '💼',
    color: 'from-blue-600 to-indigo-700',
    optimalLength: { min: 60, max: 80 },
    tips: ['Professional tone', 'Value-driven content', 'How-to guides work well'],
  },
  facebook: {
    name: 'Facebook',
    icon: '👥',
    color: 'from-blue-500 to-purple-600',
    optimalLength: { min: 40, max: 80 },
    tips: ['Ask questions', 'Emotional triggers', 'Use emojis sparingly'],
  },
  instagram: {
    name: 'Instagram',
    icon: '📸',
    color: 'from-purple-600 to-pink-600',
    optimalLength: { min: 30, max: 60 },
    tips: ['Short and visual', 'Emoji-friendly', 'Call to action'],
  },
  blog: {
    name: 'Blog',
    icon: '📝',
    color: 'from-indigo-500 to-purple-600',
    optimalLength: { min: 50, max: 70 },
    tips: ['SEO optimized', 'Include keywords', 'Clear value proposition'],
  },
  email: {
    name: 'Email',
    icon: '✉️',
    color: 'from-emerald-500 to-cyan-600',
    optimalLength: { min: 40, max: 60 },
    tips: ['Personalization works', 'Create urgency', 'Be specific'],
  },
  youtube: {
    name: 'YouTube',
    icon: '🎥',
    color: 'from-red-500 to-pink-600',
    optimalLength: { min: 60, max: 70 },
    tips: ['Intrigue and curiosity', 'Capitalize key words', 'Front-load value'],
  },
  tiktok: {
    name: 'TikTok',
    icon: '🎵',
    color: 'from-cyan-500 to-pink-500',
    optimalLength: { min: 20, max: 50 },
    tips: ['Short and catchy', 'Trend-aware', 'Questions work well'],
  },
};
