// Headline Scoring Utilities
// Comprehensive algorithms for analyzing and scoring headlines

export interface HeadlineScore {
  overall: number;
  seo: number;
  clarity: number;
  skimmability: number;
  wordBalance: number;
  sentiment: number;
  platformScores?: {
    [platform: string]: number;
  };
}

export interface WordBalance {
  common: number;
  uncommon: number;
  emotional: number;
  power: number;
}

// Common words (typically have lower value)
const COMMON_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'be', 'been',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those',
]);

// Power words that increase engagement
const POWER_WORDS = new Set([
  'ultimate', 'essential', 'perfect', 'amazing', 'incredible', 'stunning',
  'exclusive', 'guaranteed', 'proven', 'revolutionary', 'breakthrough',
  'secret', 'discover', 'revealed', 'master', 'unlock', 'transform',
  'boost', 'skyrocket', 'dominate', 'crushing', 'killer', 'explosive',
  'massive', 'epic', 'legendary', 'insane', 'jaw-dropping', 'mind-blowing',
  'powerful', 'effective', 'simple', 'easy', 'quick', 'fast', 'instant',
]);

// Emotional trigger words
const EMOTIONAL_WORDS = new Set([
  'love', 'hate', 'fear', 'joy', 'happy', 'sad', 'angry', 'excited',
  'worried', 'anxious', 'confident', 'proud', 'grateful', 'inspired',
  'motivated', 'passionate', 'heartbreaking', 'hilarious', 'shocking',
  'surprising', 'devastating', 'delightful', 'terrifying', 'thrilling',
]);

// SEO-friendly words and patterns
const SEO_KEYWORDS = new Set([
  'how', 'what', 'why', 'when', 'where', 'guide', 'tips', 'tricks',
  'best', 'top', 'review', 'comparison', 'vs', 'tutorial', 'learn',
  'beginner', 'advanced', 'complete', 'ultimate', 'definitive',
]);

// Calculate word balance
export function analyzeWordBalance(headline: string): WordBalance {
  const words = headline.toLowerCase().split(/\s+/);
  const balance: WordBalance = {
    common: 0,
    uncommon: 0,
    emotional: 0,
    power: 0,
  };

  words.forEach((word) => {
    const cleanWord = word.replace(/[^\w]/g, '');
    if (COMMON_WORDS.has(cleanWord)) {
      balance.common++;
    } else {
      balance.uncommon++;
    }
    if (EMOTIONAL_WORDS.has(cleanWord)) {
      balance.emotional++;
    }
    if (POWER_WORDS.has(cleanWord)) {
      balance.power++;
    }
  });

  return balance;
}

// SEO Score Analysis
export function calculateSEOScore(headline: string): number {
  let score = 0;
  const lowerHeadline = headline.toLowerCase();
  const words = lowerHeadline.split(/\s+/);
  const wordCount = words.length;

  // Ideal length: 50-70 characters (15-20 points)
  const charCount = headline.length;
  if (charCount >= 50 && charCount <= 70) {
    score += 20;
  } else if (charCount >= 40 && charCount < 50) {
    score += 15;
  } else if (charCount > 70 && charCount <= 80) {
    score += 15;
  } else {
    score += 5;
  }

  // Word count: 6-12 words is ideal (15 points)
  if (wordCount >= 6 && wordCount <= 12) {
    score += 15;
  } else if (wordCount >= 4 && wordCount < 6) {
    score += 10;
  } else {
    score += 5;
  }

  // Contains SEO keywords (20 points)
  const seoKeywordCount = words.filter((word) => SEO_KEYWORDS.has(word.replace(/[^\w]/g, ''))).length;
  score += Math.min(seoKeywordCount * 10, 20);

  // Starts with number (10 points) - list posts perform well
  if (/^\d+/.test(headline)) {
    score += 10;
  }

  // Contains question mark (10 points) - questions engage
  if (headline.includes('?')) {
    score += 10;
  }

  // Contains colon or dash (5 points) - good for structure
  if (headline.includes(':') || headline.includes('-')) {
    score += 5;
  }

  // Power words bonus (20 points)
  const powerWordCount = words.filter((word) => POWER_WORDS.has(word.replace(/[^\w]/g, ''))).length;
  score += Math.min(powerWordCount * 7, 20);

  return Math.min(score, 100);
}

// Clarity Score - how easy to understand
export function calculateClarityScore(headline: string): number {
  let score = 100;
  const words = headline.split(/\s+/);

  // Penalize very long words (complex)
  const longWords = words.filter((word) => word.length > 12).length;
  score -= longWords * 10;

  // Penalize excessive punctuation
  const punctuationCount = (headline.match(/[!?.,;:]/g) || []).length;
  if (punctuationCount > 3) {
    score -= (punctuationCount - 3) * 5;
  }

  // Penalize ALL CAPS
  const capsWords = words.filter((word) => word === word.toUpperCase() && word.length > 1).length;
  score -= capsWords * 15;

  // Reward simple sentence structure
  if (!headline.includes(';') && !headline.includes(',')) {
    score += 10;
  }

  // Penalize very short headlines (too vague)
  if (headline.length < 20) {
    score -= 20;
  }

  return Math.max(0, Math.min(score, 100));
}

// Skimmability Score - how easy to scan/read quickly
export function calculateSkimmabilityScore(headline: string): number {
  let score = 50;
  const words = headline.split(/\s+/);
  const wordCount = words.length;

  // Ideal word count for skimming: 6-10 words
  if (wordCount >= 6 && wordCount <= 10) {
    score += 30;
  } else if (wordCount >= 4 && wordCount < 6) {
    score += 20;
  } else if (wordCount > 10 && wordCount <= 15) {
    score += 15;
  } else {
    score += 5;
  }

  // Starts with strong word (number or power word)
  const firstWord = words[0].toLowerCase().replace(/[^\w]/g, '');
  if (/^\d+/.test(words[0]) || POWER_WORDS.has(firstWord)) {
    score += 15;
  }

  // Has clear structure (colon, dash, or question)
  if (headline.includes(':') || headline.includes('—') || headline.includes('?')) {
    score += 10;
  }

  // Not too many capitalized words
  const capsCount = words.filter((word) => /^[A-Z]/.test(word) && word !== words[0]).length;
  if (capsCount <= 2) {
    score += 5;
  }

  return Math.min(score, 100);
}

// Sentiment Analysis (positive/negative emotional impact)
export function calculateSentimentScore(headline: string): number {
  const lowerHeadline = headline.toLowerCase();
  const words = lowerHeadline.split(/\s+/).map((w) => w.replace(/[^\w]/g, ''));

  let positiveCount = 0;
  let negativeCount = 0;

  const positiveWords = ['amazing', 'best', 'great', 'awesome', 'perfect', 'love', 'wonderful', 'excellent', 'fantastic', 'incredible', 'brilliant', 'outstanding'];
  const negativeWords = ['worst', 'terrible', 'bad', 'awful', 'hate', 'horrible', 'disaster', 'fail', 'mistake', 'avoid', 'never', 'stop'];

  words.forEach((word) => {
    if (positiveWords.includes(word)) positiveCount++;
    if (negativeWords.includes(word)) negativeCount++;
  });

  // Emotional words increase engagement
  const emotionalCount = words.filter((word) => EMOTIONAL_WORDS.has(word)).length;

  // Base score starts at 50 (neutral)
  let score = 50;

  // Positive sentiment boosts score
  score += positiveCount * 15;

  // Negative sentiment can work (curiosity) but less effective
  score += negativeCount * 8;

  // Emotional engagement boost
  score += emotionalCount * 10;

  return Math.min(score, 100);
}

// Platform-specific optimization
export function calculatePlatformScore(headline: string, platform: string): number {
  const baseScore = calculateOverallScore(headline).overall;
  let platformBonus = 0;

  const charCount = headline.length;
  const lowerHeadline = headline.toLowerCase();

  switch (platform) {
    case 'twitter':
    case 'x':
      // Twitter/X: Short, punchy headlines (under 100 chars)
      if (charCount <= 100) platformBonus += 15;
      if (headline.includes('#')) platformBonus += 10;
      if (/^\d+/.test(headline)) platformBonus += 10; // Lists work well
      break;

    case 'linkedin':
      // LinkedIn: Professional, value-driven (60-80 chars)
      if (charCount >= 60 && charCount <= 80) platformBonus += 15;
      if (lowerHeadline.includes('how to') || lowerHeadline.includes('guide')) platformBonus += 10;
      if (POWER_WORDS.has(headline.split(/\s+/)[0].toLowerCase())) platformBonus += 10;
      break;

    case 'facebook':
      // Facebook: Emotional, question-based
      if (headline.includes('?')) platformBonus += 15;
      const emotionalCount = headline.split(/\s+/).filter((w) => EMOTIONAL_WORDS.has(w.toLowerCase())).length;
      platformBonus += emotionalCount * 8;
      break;

    case 'instagram':
      // Instagram: Visual, short, emoji-friendly
      if (charCount <= 60) platformBonus += 15;
      if (headline.includes('📸') || headline.includes('✨')) platformBonus += 10;
      break;

    case 'blog':
    case 'email':
      // Blog/Email: Informative, SEO-optimized (50-70 chars)
      if (charCount >= 50 && charCount <= 70) platformBonus += 15;
      if (lowerHeadline.includes('how') || lowerHeadline.includes('what') || lowerHeadline.includes('why')) {
        platformBonus += 10;
      }
      if (/^\d+/.test(headline)) platformBonus += 10;
      break;

    case 'youtube':
      // YouTube: Intriguing, caps key words (60-70 chars)
      if (charCount >= 60 && charCount <= 70) platformBonus += 15;
      const capsWords = headline.split(/\s+/).filter((w) => w === w.toUpperCase() && w.length > 1).length;
      if (capsWords >= 1 && capsWords <= 3) platformBonus += 10;
      break;

    case 'tiktok':
      // TikTok: Short, trendy, question-based
      if (charCount <= 50) platformBonus += 15;
      if (headline.includes('?')) platformBonus += 10;
      if (headline.includes('#')) platformBonus += 5;
      break;

    default:
      platformBonus = 0;
  }

  return Math.min(baseScore + platformBonus, 100);
}

// Overall headline score
export function calculateOverallScore(headline: string): HeadlineScore {
  const seo = calculateSEOScore(headline);
  const clarity = calculateClarityScore(headline);
  const skimmability = calculateSkimmabilityScore(headline);
  const sentiment = calculateSentimentScore(headline);

  const balance = analyzeWordBalance(headline);
  const totalWords = balance.common + balance.uncommon;
  const wordBalance = totalWords > 0 
    ? Math.min(((balance.uncommon / totalWords) * 100 + (balance.power * 10) + (balance.emotional * 8)), 100)
    : 0;

  // Weighted average: SEO (30%), Clarity (25%), Skimmability (20%), Sentiment (15%), WordBalance (10%)
  const overall = Math.round(
    seo * 0.3 + clarity * 0.25 + skimmability * 0.2 + sentiment * 0.15 + wordBalance * 0.1
  );

  return {
    overall,
    seo,
    clarity,
    skimmability,
    wordBalance,
    sentiment,
  };
}

// Get platform-specific scores for all platforms
export function calculateAllPlatformScores(headline: string): { [platform: string]: number } {
  const platforms = ['twitter', 'linkedin', 'facebook', 'instagram', 'blog', 'email', 'youtube', 'tiktok'];
  const scores: { [platform: string]: number } = {};

  platforms.forEach((platform) => {
    scores[platform] = calculatePlatformScore(headline, platform);
  });

  return scores;
}

// Get recommendations for improving headline
export function getHeadlineRecommendations(headline: string): string[] {
  const recommendations: string[] = [];
  const score = calculateOverallScore(headline);
  const charCount = headline.length;
  const wordCount = headline.split(/\s+/).length;
  const balance = analyzeWordBalance(headline);

  // SEO recommendations
  if (score.seo < 70) {
    if (charCount < 50) {
      recommendations.push('Increase headline length to 50-70 characters for better SEO');
    }
    if (charCount > 80) {
      recommendations.push('Shorten headline to 50-70 characters for optimal SEO');
    }
    if (wordCount < 6) {
      recommendations.push('Add more descriptive words (aim for 6-12 words)');
    }
    if (balance.power === 0) {
      recommendations.push('Include power words like "ultimate", "essential", or "proven"');
    }
    if (!/^\d+/.test(headline) && !headline.includes('?')) {
      recommendations.push('Consider starting with a number or using a question format');
    }
  }

  // Clarity recommendations
  if (score.clarity < 70) {
    const longWords = headline.split(/\s+/).filter((w) => w.length > 12).length;
    if (longWords > 0) {
      recommendations.push('Simplify complex words for better clarity');
    }
    if (headline.length < 20) {
      recommendations.push('Headline is too short and may be unclear - add more context');
    }
  }

  // Word balance recommendations
  if (balance.power === 0 && balance.emotional === 0) {
    recommendations.push('Add emotional or power words to increase engagement');
  }

  // Sentiment recommendations
  if (score.sentiment < 50) {
    recommendations.push('Consider adding more engaging or emotional language');
  }

  if (recommendations.length === 0) {
    recommendations.push('Great headline! Consider testing different variations.');
  }

  return recommendations;
}

// Generate headline variations (mock AI suggestions)
export function generateHeadlineVariations(originalHeadline: string, count: number = 5): string[] {
  // This is a simplified version - in production, this would call an AI API
  const variations: string[] = [];
  const words = originalHeadline.split(/\s+/);

  // Variation 1: Add a number
  if (!/^\d+/.test(originalHeadline)) {
    variations.push(`7 ${originalHeadline}`);
  }

  // Variation 2: Make it a question
  if (!originalHeadline.includes('?')) {
    variations.push(`How to ${originalHeadline}?`);
  }

  // Variation 3: Add power word
  const powerWordExamples = ['Ultimate', 'Essential', 'Proven', 'Complete'];
  variations.push(`${powerWordExamples[Math.floor(Math.random() * powerWordExamples.length)]} ${originalHeadline}`);

  // Variation 4: Add year
  variations.push(`${originalHeadline} in 2025`);

  // Variation 5: Add "Guide"
  variations.push(`${originalHeadline}: A Complete Guide`);

  return variations.slice(0, count);
}
