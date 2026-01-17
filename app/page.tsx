'use client'

import { useState } from 'react'

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const features = [
    {
      icon: '🔒',
      title: 'Military-Grade Encryption',
      description: 'AES-256 encryption keeps your data secure from hackers and surveillance'
    },
    {
      icon: '🌍',
      title: 'Global Server Network',
      description: '5000+ servers in 60+ countries for fast, reliable connections'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast Speeds',
      description: 'Stream, download, and browse without buffering or slowdowns'
    },
    {
      icon: '🚫',
      title: 'No-Logs Policy',
      description: 'We never track, collect, or share your private data'
    },
    {
      icon: '📱',
      title: 'Multi-Device Support',
      description: 'Protect up to 10 devices simultaneously with one account'
    },
    {
      icon: '🛡️',
      title: '24/7 Protection',
      description: 'Automatic kill switch and DNS leak protection for complete security'
    }
  ]

  const plans = [
    {
      name: 'Monthly',
      price: '$12.99',
      period: '/month',
      savings: '',
      features: [
        'Access to all servers',
        'Unlimited bandwidth',
        '24/7 customer support',
        '30-day money-back guarantee',
        'Up to 10 devices'
      ],
      popular: false
    },
    {
      name: '1-Year',
      price: '$4.99',
      period: '/month',
      savings: 'Save 62%',
      billed: 'Billed $59.88 annually',
      features: [
        'Everything in Monthly',
        'Priority customer support',
        'Ad blocker included',
        'Threat protection',
        'Up to 10 devices'
      ],
      popular: true
    },
    {
      name: '2-Year',
      price: '$3.29',
      period: '/month',
      savings: 'Save 75%',
      billed: 'Billed $78.96 every 2 years',
      features: [
        'Everything in 1-Year',
        'Dedicated IP option',
        'Double VPN protection',
        'Onion over VPN',
        'Up to 10 devices'
      ],
      popular: false
    }
  ]

  const countries = [
    '🇺🇸 United States',
    '🇬🇧 United Kingdom',
    '🇨🇦 Canada',
    '🇩🇪 Germany',
    '🇫🇷 France',
    '🇯🇵 Japan',
    '🇦🇺 Australia',
    '🇸🇬 Singapore',
    '🇳🇱 Netherlands',
    '🇸🇪 Sweden',
    '🇨🇭 Switzerland',
    '🇪🇸 Spain'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-white font-bold text-xl">SecureVPN</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</a>
              <a href="#servers" className="text-gray-300 hover:text-white transition">Servers</a>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Your Privacy is
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Priceless</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Browse anonymously, stream without limits, and protect your data with the world's most trusted VPN service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition shadow-lg shadow-blue-500/50">
              Start Free Trial
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg transition backdrop-blur-sm border border-white/20">
              See How It Works
            </button>
          </div>
          <p className="text-gray-400 mt-4 text-sm">30-day money-back guarantee • No credit card required</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Why Choose SecureVPN?
          </h2>
          <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto">
            Industry-leading features to keep you safe, secure, and unrestricted online
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include our full feature set.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-blue-600 to-blue-700 shadow-2xl shadow-blue-500/50 scale-105'
                    : 'bg-white/5 backdrop-blur-sm border border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-cyan-400 text-blue-900 px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                {plan.savings && (
                  <p className="text-cyan-300 font-semibold mb-4">{plan.savings}</p>
                )}
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-300">{plan.period}</span>
                </div>
                {plan.billed && (
                  <p className="text-gray-300 text-sm mb-6">{plan.billed}</p>
                )}
                <button
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full py-3 rounded-lg font-semibold transition mb-6 ${
                    plan.popular
                      ? 'bg-white text-blue-600 hover:bg-gray-100'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {selectedPlan === plan.name ? 'Selected ✓' : 'Get Started'}
                </button>
                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start text-gray-200">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Server Locations */}
      <section id="servers" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Global Server Network
          </h2>
          <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto">
            Connect to ultra-fast servers in 60+ countries worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {countries.map((country, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition text-center"
              >
                <span className="text-white font-medium">{country}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 mt-8">+ 48 more countries available</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join millions of users protecting their privacy with SecureVPN
          </p>
          <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition shadow-lg">
            Start Your Free Trial
          </button>
          <p className="text-white/80 mt-4 text-sm">No commitment • Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/40 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-white font-bold text-xl">SecureVPN</span>
              </div>
              <p className="text-gray-400 text-sm">
                Protecting your digital privacy since 2018
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Apps</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Status</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 SecureVPN. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
