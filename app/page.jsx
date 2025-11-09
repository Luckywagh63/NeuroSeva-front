"use client";
import React, { useState } from 'react';
import { Menu, X, Brain, Activity, Languages, FileText, Shield, Users, ChevronRight, PlayCircle, CheckCircle, Zap, Lock, Globe, Heart, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleStartScreening = () => {
    window.location.href = '/dashboard';
  };

  const handleWatchDemo = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Navigation */}
    
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-100/50 via-transparent to-blue-100/50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(20 184 166 / 0.1) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
        
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-100 border border-teal-200 rounded-full">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-teal-700 font-medium">AI-Powered Detection</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Detect Dementia
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
                  Before It's Late
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Advanced AI analyzes speech patterns and cognitive behavior to identify early warning signs. Fast, accurate, and accessible in 15+ languages.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleStartScreening}
                  className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-2xl hover:shadow-teal-500/50 transition-all font-bold text-lg flex items-center justify-center space-x-2"
                >
                  <span>Start Free Screening</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={handleWatchDemo}
                  className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl hover:border-teal-300 hover:bg-teal-50 transition-all font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <PlayCircle className="w-5 h-5 text-teal-600" />
                  <span>See Demo</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-teal-600">10K+</div>
                  <div className="text-sm text-gray-600">Tests Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">95%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">15+</div>
                  <div className="text-sm text-gray-600">Languages</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white border-2 border-teal-100 rounded-3xl p-8 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop"
                  alt="Doctor with elderly patient"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl border border-teal-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-gray-900 font-semibold text-sm">Memory Analysis</div>
                        <div className="text-gray-600 text-xs">Pattern Recognition</div>
                      </div>
                    </div>
                    <div className="text-teal-600 font-bold">92%</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl border border-blue-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-gray-900 font-semibold text-sm">Speech Patterns</div>
                        <div className="text-gray-600 text-xs">Voice Analysis</div>
                      </div>
                    </div>
                    <div className="text-blue-600 font-bold">88%</div>
                  </div>

                  <div className="p-4 bg-gradient-to-r from-teal-100 to-blue-100 rounded-xl border border-teal-200">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900 font-semibold">Risk Assessment</span>
                      <span className="px-3 py-1 bg-teal-500 text-white rounded-lg text-sm font-bold">Low Risk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Comprehensive AI Screening
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Clinical-grade assessment powered by machine learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Activity className="w-6 h-6" />,
                title: 'Cognitive Tasks',
                description: 'Interactive memory and attention tests with real-time AI analysis.',
                color: 'from-teal-500 to-blue-500',
                bg: 'from-teal-50 to-blue-50'
              },
              {
                icon: <Brain className="w-6 h-6" />,
                title: 'Speech Analysis',
                description: 'Detect subtle changes in fluency, vocabulary, and coherence patterns.',
                color: 'from-blue-500 to-indigo-500',
                bg: 'from-blue-50 to-indigo-50'
              },
              {
                icon: <Languages className="w-6 h-6" />,
                title: 'Multi-Language',
                description: 'Available in 15+ vernacular languages for global accessibility.',
                color: 'from-indigo-500 to-purple-500',
                bg: 'from-indigo-50 to-purple-50'
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: 'Performance Tracking',
                description: 'Monitor changes over time with baseline comparisons.',
                color: 'from-purple-500 to-pink-500',
                bg: 'from-purple-50 to-pink-50'
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Clinical Scoring',
                description: 'Evidence-based risk assessment for healthcare referrals.',
                color: 'from-pink-500 to-rose-500',
                bg: 'from-pink-50 to-rose-50'
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: 'Family Portal',
                description: 'Secure dashboard for monitoring and care coordination.',
                color: 'from-rose-500 to-teal-500',
                bg: 'from-rose-50 to-teal-50'
              }
            ].map((feature, idx) => (
              <div key={idx} className={`group bg-gradient-to-br ${feature.bg} border-2 border-gray-100 hover:border-teal-300 rounded-2xl p-6 transition-all hover:scale-105 hover:shadow-xl`}>
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section - Real World Impact */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=800&h=600&fit=crop"
                alt="Healthcare professional analyzing data"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border-2 border-teal-100">
                <div className="flex items-center space-x-3">
                  <Heart className="w-8 h-8 text-teal-600" />
                  <div>
                    <div className="text-2xl font-bold text-gray-900">50M+</div>
                    <div className="text-sm text-gray-600">Lives Affected</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Early Detection Changes Everything
              </h2>
              <p className="text-lg text-gray-600">
                Dementia affects over 50 million people worldwide. Early detection can improve treatment outcomes, help families prepare, and enhance quality of life for years to come.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Better Treatment Options</h4>
                    <p className="text-gray-600 text-sm">Interventions are most effective in early stages</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Family Planning</h4>
                    <p className="text-gray-600 text-sm">Time to make important decisions together</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Access to Support</h4>
                    <p className="text-gray-600 text-sm">Connect with resources and care networks early</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get Results in 3 Steps
            </h2>
            <p className="text-xl text-gray-600">Complete assessment in just 15 minutes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Create Profile',
                description: 'Quick signup with basic medical history for baseline assessment.',
                icon: <Users className="w-8 h-8" />,
                image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=400&h=300&fit=crop'
              },
              {
                step: '02',
                title: 'Take Tests',
                description: 'Complete cognitive tasks, speech exercises, and behavioral assessments.',
                icon: <Activity className="w-8 h-8" />,
                image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400&h=300&fit=crop'
              },
              {
                step: '03',
                title: 'Get Results',
                description: 'Receive detailed risk report with personalized recommendations.',
                icon: <FileText className="w-8 h-8" />,
                image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop'
              }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-teal-300 transition-all hover:shadow-xl">
                  <img 
                    src={step.image}
                    alt={step.title}
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                  <div className="text-5xl font-bold text-teal-200 mb-4">{step.step}</div>
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl flex items-center justify-center text-white mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-teal-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 relative bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white border-2 border-teal-100 rounded-3xl p-12 shadow-xl">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">HIPAA Compliant</h3>
                <p className="text-gray-600">Bank-level encryption for all medical data</p>
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">FDA Reviewed</h3>
                <p className="text-gray-600">Clinical validation with healthcare partners</p>
              </div>
              <div className="space-y-3">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Global Access</h3>
                <p className="text-gray-600">Available in 15+ languages worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-3xl p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Early Detection Saves Lives
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Join thousands who are taking proactive steps toward cognitive health. Start your free screening today.
              </p>
              <button 
                onClick={handleStartScreening}
                className="px-10 py-5 bg-white text-teal-600 rounded-xl hover:bg-gray-50 transition-all font-bold text-lg inline-flex items-center space-x-2 shadow-2xl"
              >
                <span>Begin Assessment</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-gray-100 py-12 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-xl">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">MindCare</span>
            </div>
            <div className="text-gray-600 text-sm">
              © 2024 MindCare. For informational purposes only. Not a substitute for professional medical advice.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}