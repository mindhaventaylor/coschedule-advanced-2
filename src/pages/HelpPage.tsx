import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MagnifyingGlassIcon,
  BookOpenIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  PlayCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const HelpPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'getting-started' | 'features' | 'billing' | 'integrations'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const categories = [
    { id: 'all', label: 'All Topics', icon: BookOpenIcon },
    { id: 'getting-started', label: 'Getting Started', icon: PlayCircleIcon },
    { id: 'features', label: 'Features', icon: DocumentTextIcon },
    { id: 'billing', label: 'Billing', icon: QuestionMarkCircleIcon },
    { id: 'integrations', label: 'Integrations', icon: ChatBubbleLeftRightIcon },
  ];

  const documentation = [
    {
      category: 'getting-started',
      title: 'Quick Start Guide',
      description: 'Learn the basics of using Headline Studio in 5 minutes',
      icon: '🚀',
      readTime: '5 min read',
    },
    {
      category: 'getting-started',
      title: 'Creating Your First Headline',
      description: 'Step-by-step tutorial on crafting engaging headlines',
      icon: '✍️',
      readTime: '8 min read',
    },
    {
      category: 'features',
      title: 'AI Headline Generation',
      description: 'Master the AI-powered headline suggestions',
      icon: '🤖',
      readTime: '10 min read',
    },
    {
      category: 'features',
      title: 'Understanding Headline Scores',
      description: 'Learn how we calculate SEO, clarity, and engagement scores',
      icon: '📊',
      readTime: '12 min read',
    },
    {
      category: 'features',
      title: 'Platform-Specific Optimization',
      description: 'Optimize headlines for different social media platforms',
      icon: '🎯',
      readTime: '7 min read',
    },
    {
      category: 'billing',
      title: 'Understanding Credits',
      description: 'How AI credits work and pricing plans',
      icon: '💳',
      readTime: '6 min read',
    },
    {
      category: 'integrations',
      title: 'WordPress Integration',
      description: 'Connect Headline Studio to your WordPress site',
      icon: '🔌',
      readTime: '9 min read',
    },
    {
      category: 'integrations',
      title: 'Browser Extension Setup',
      description: 'Install and use the browser extension',
      icon: '🌐',
      readTime: '5 min read',
    },
  ];

  const faqs = [
    {
      question: 'How does the AI headline generation work?',
      answer: 'Our AI uses advanced natural language processing to analyze your content and generate multiple headline variations. It considers factors like SEO keywords, emotional impact, clarity, and platform-specific best practices.',
    },
    {
      question: 'What are AI credits and how do they work?',
      answer: 'AI credits are used each time you generate headlines with our AI. Each generation uses 1 credit. Free plans include 10 credits/month, Pro plans include 100 credits/month, and you can purchase additional credits anytime.',
    },
    {
      question: 'Can I use Headline Studio for multiple platforms?',
      answer: 'Yes! Headline Studio optimizes headlines for various platforms including social media (Facebook, Twitter, LinkedIn, Instagram), blog posts, email subject lines, YouTube titles, and more.',
    },
    {
      question: 'What makes a good headline score?',
      answer: 'Scores above 70 are considered good. We analyze SEO value, word balance, clarity, skimmability, and emotional impact. The optimal score depends on your platform and audience.',
    },
    {
      question: 'Can I integrate with my content management system?',
      answer: 'Yes, we offer integrations with WordPress, Medium, LinkedIn, and other popular platforms. The browser extension also works with any web-based CMS.',
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! Our free plan includes 10 AI credits per month and access to basic headline analysis. You can upgrade anytime to unlock unlimited analysis and more credits.',
    },
    {
      question: 'How do I cancel my subscription?',
      answer: 'You can cancel your subscription anytime from the Account > Billing page. Your access will continue until the end of your current billing period.',
    },
    {
      question: 'Do you offer team plans?',
      answer: 'Yes! Our Business plan includes team collaboration features, shared workspaces, and bulk credit purchasing. Contact us for custom enterprise plans.',
    },
  ];

  const tutorials = [
    {
      title: 'Getting Started with Headline Studio',
      duration: '3:45',
      thumbnail: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    },
    {
      title: 'AI Headline Generation Tutorial',
      duration: '5:20',
      thumbnail: 'bg-gradient-to-br from-purple-600 to-pink-600',
    },
    {
      title: 'Optimizing for SEO',
      duration: '4:15',
      thumbnail: 'bg-gradient-to-br from-cyan-500 to-blue-600',
    },
  ];

  const filteredDocs = documentation.filter(
    (doc) =>
      (activeCategory === 'all' || doc.category === activeCategory) &&
      (searchQuery === '' || doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || doc.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-400 bg-clip-text text-transparent mb-4">
            Help Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to master headline creation
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto mt-8"
          >
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Search for help articles, tutorials, FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 rounded-xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(category.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400'
              }`}
            >
              <category.icon className="w-5 h-5" />
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Documentation */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Documentation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDocs.map((doc, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all cursor-pointer group"
                  >
                    <div className="text-4xl mb-4">{doc.icon}</div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{doc.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-500">{doc.readTime}</span>
                      <ChevronRightIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Video Tutorials */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Video Tutorials</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tutorials.map((tutorial, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -4 }}
                    className="group cursor-pointer"
                  >
                    <div className={`aspect-video ${tutorial.thumbnail} rounded-xl flex items-center justify-center mb-3 relative overflow-hidden`}>
                      <PlayCircleIcon className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {tutorial.duration}
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tutorial.title}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <span className="font-semibold text-gray-900 dark:text-white pr-4">{faq.question}</span>
                      <motion.div
                        animate={{ rotate: openFaq === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDownIcon className="w-5 h-5 text-gray-500 flex-shrink-0" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-gray-600 dark:text-gray-400">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-indigo-500 via-purple-600 to-cyan-400 rounded-xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-3">
                {['API Documentation', 'System Status', 'Feature Requests', 'Community Forum'].map((link, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ x: 4 }}
                    href="#"
                    className="block py-2 hover:bg-white/10 rounded-lg px-3 transition-all"
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Contact Support</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg font-medium"
                >
                  <PaperAirplaneIcon className="w-5 h-5" />
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Response Time */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800"
            >
              <div className="flex items-start gap-3">
                <ChatBubbleLeftRightIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-300 mb-1">
                    Fast Response Time
                  </h4>
                  <p className="text-sm text-emerald-700 dark:text-emerald-400">
                    Our team typically responds within 24 hours on business days
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
