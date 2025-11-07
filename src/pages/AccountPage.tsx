import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserCircleIcon,
  CreditCardIcon,
  BellIcon,
  ShieldCheckIcon,
  LinkIcon,
  ChartBarIcon,
  SparklesIcon,
  MoonIcon,
  SunIcon,
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const AccountPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'profile' | 'billing' | 'integrations' | 'preferences'>('profile');
  const [credits, setCredits] = useState(150);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'business'>('pro');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: UserCircleIcon },
    { id: 'billing', label: 'Billing & Credits', icon: CreditCardIcon },
    { id: 'integrations', label: 'Integrations', icon: LinkIcon },
    { id: 'preferences', label: 'Preferences', icon: BellIcon },
  ];

  const creditPackages = [
    { credits: 100, price: 9.99, bonus: 0 },
    { credits: 250, price: 19.99, bonus: 25 },
    { credits: 500, price: 34.99, bonus: 75 },
    { credits: 1000, price: 59.99, bonus: 200 },
  ];

  const integrations = [
    { name: 'WordPress', icon: '🔗', status: 'connected', color: 'from-blue-500 to-cyan-500' },
    { name: 'Medium', icon: '📝', status: 'disconnected', color: 'from-gray-500 to-gray-600' },
    { name: 'LinkedIn', icon: '💼', status: 'connected', color: 'from-blue-600 to-indigo-600' },
    { name: 'Twitter/X', icon: '🐦', status: 'disconnected', color: 'from-sky-500 to-blue-600' },
    { name: 'Facebook', icon: '👥', status: 'connected', color: 'from-blue-500 to-purple-600' },
    { name: 'Mailchimp', icon: '✉️', status: 'disconnected', color: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-400 bg-clip-text text-transparent mb-2">
            Account Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account, billing, and preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Credits Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 bg-gradient-to-br from-indigo-500 via-purple-600 to-cyan-400 rounded-xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-2 mb-2">
                <SparklesIcon className="w-5 h-5" />
                <span className="text-sm font-medium opacity-90">AI Credits</span>
              </div>
              <div className="text-3xl font-bold mb-1">{credits}</div>
              <p className="text-sm opacity-80">Available credits</p>
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                    JD
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors">
                      Change Avatar
                    </button>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      JPG, PNG or GIF. Max size 2MB
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="John"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Doe"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue="john.doe@example.com"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      defaultValue="Acme Marketing Agency"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security</h3>
                  <button className="px-6 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg transition-colors">
                    Change Password
                  </button>
                </div>

                <div className="mt-8 flex justify-end gap-4">
                  <button className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {/* Billing Tab */}
            {activeTab === 'billing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Current Plan */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Current Plan</h2>
                  
                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold mb-1">Pro Plan</h3>
                        <p className="opacity-90">$29/month • Billed monthly</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold">$29</div>
                        <p className="text-sm opacity-80">per month</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full px-6 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors font-medium">
                    Change Plan
                  </button>
                </div>

                {/* Purchase Credits */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Purchase AI Credits</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {creditPackages.map((pkg, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ y: -4 }}
                        className="border-2 border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <div className="text-3xl font-bold text-gray-900 dark:text-white">
                              {pkg.credits}
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">credits</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                              ${pkg.price}
                            </div>
                          </div>
                        </div>
                        {pkg.bonus > 0 && (
                          <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-sm font-medium px-3 py-1 rounded-full inline-block">
                            +{pkg.bonus} bonus credits
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
                  
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
                        VISA
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">•••• •••• •••• 4242</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Expires 12/25</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      Update
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Connected Integrations</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {integrations.map((integration, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -2 }}
                      className="border border-gray-200 dark:border-gray-700 rounded-xl p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${integration.color} flex items-center justify-center text-2xl`}>
                            {integration.icon}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">{integration.name}</h3>
                            <p className={`text-sm ${
                              integration.status === 'connected'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              {integration.status === 'connected' ? 'Connected' : 'Not connected'}
                            </p>
                          </div>
                        </div>
                        <button
                          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            integration.status === 'connected'
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50'
                              : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50'
                          }`}
                        >
                          {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Preferences</h2>
                
                {/* Theme Toggle */}
                <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Theme</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Choose your preferred color scheme
                      </p>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      {theme === 'dark' ? (
                        <>
                          <SunIcon className="w-5 h-5" />
                          <span>Light</span>
                        </>
                      ) : (
                        <>
                          <MoonIcon className="w-5 h-5" />
                          <span>Dark</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Notifications */}
                <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Notifications</h3>
                  
                  <div className="space-y-4">
                    {['Email notifications', 'Weekly reports', 'Marketing emails', 'Product updates'].map((item, index) => (
                      <label key={index} className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        <input
                          type="checkbox"
                          defaultChecked={index < 2}
                          className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Language */}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Language</h3>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
