"use client";

import React, { useState, useEffect } from "react";
import { generateEnhancedRecommendations } from "../lib/ai/recommendation-engine";
import { formatRecommendationAsText, toast, validateBusinessIdea, formatCurrency, formatPercentage } from "../lib/ai/utils";
import { InputData, Recommendation } from "../lib/ai/types";
import AIChatbot from "../components/AIChatbot";
import BusinessDashboard from "../components/BusinessDashboard";
import BusinessPlanGenerator from "../components/BusinessPlanGenerator";

const defaultInput: InputData = {
  name: "",
  industry: "Retail",
  experienceYears: 0,
  budgetPKR: 100000,
  goal: "Earn revenue / Start small / Validate idea",
  targetAudience: "18-35 urban shoppers",
  location: "Pakistan",
};

export default function Page() {
  const [input, setInput] = useState<InputData>(defaultInput);
  const [history, setHistory] = useState<Recommendation[]>(() => {
    try {
      const s = localStorage.getItem("pb_reco_history");
      return s ? JSON.parse(s) : [];
    } catch (e) {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<Recommendation | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'analysis' | 'financials' | 'swot' | 'dashboard' | 'plan'>('overview');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("pb_reco_history", JSON.stringify(history));
  }, [history]);

  function handleChange<K extends keyof InputData>(k: K, v: InputData[K]) {
    setInput((s) => ({ ...s, [k]: v }));
  }

  function onGenerate() {
    // Validate input first
    const validation = validateBusinessIdea(input);
    if (!validation.isValid) {
      toast(`Validation Issues: ${validation.issues.join(", ")}`);
    }

    setLoading(true);
    // Simulate AI processing time
    setTimeout(() => {
      const reco = generateEnhancedRecommendations(input);
      setCurrent(reco);
      setHistory((h) => [reco, ...h].slice(0, 20));
      setLoading(false);
      toast("✨ AI-powered recommendation generated successfully!");
    }, 1200);
  }

  function onCopyJSON() {
    if (!current) return;
    navigator.clipboard.writeText(JSON.stringify(current, null, 2));
    toast("📋 Complete analysis copied to clipboard");
  }

  function onDownloadTxt() {
    if (!current) return;
    const blob = new Blob([formatRecommendationAsText(current)], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `business-plan-${current.title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast("📄 Business plan downloaded successfully!");
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem("pb_reco_history");
    toast("🗑️ History cleared");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black text-gray-100 p-6 relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 via-yellow-400 to-gold-400"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex items-center justify-between mb-8 backdrop-blur-sm bg-gray-900/30 p-6 rounded-2xl border border-purple-500/20 shadow-2xl">
          <div>
            <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-gold-400 via-yellow-400 to-gold-500 bg-clip-text text-transparent drop-shadow-lg">
              � VIP AI Business Intelligence Suite
            </h1>
            <p className="text-gray-300 mt-2 text-lg font-medium">Premium AI-powered insights • Pakistani market intelligence • Executive-grade analysis</p>
            <div className="flex items-center mt-2 space-x-4">
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1 rounded-full text-xs font-bold text-white">PREMIUM</span>
              <span className="bg-gradient-to-r from-yellow-600 to-orange-600 px-3 py-1 rounded-full text-xs font-bold text-white">AI-POWERED</span>
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 px-3 py-1 rounded-full text-xs font-bold text-white">PAKISTANI MARKET</span>
            </div>
          </div>
          <div className="text-sm bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl border border-purple-400/30 shadow-lg">
            <div className="flex items-center space-x-2">
              <span className="text-yellow-400">⭐</span>
              <span className="font-bold text-white">Created by M.F Ch</span>
              <span className="text-yellow-400">⭐</span>
            </div>
            <div className="text-xs text-purple-200 mt-1">Executive Business Consultant</div>
          </div>
        </header>

        <section className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Input Form */}
          <form className="xl:col-span-1 bg-gradient-to-br from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-6 flex items-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              � Executive Business Profile
            </h2>
            
            <label className="block text-sm font-medium text-purple-300 mb-3">👤 Founder / Business Name</label>
            <input 
              value={input.name} 
              onChange={(e) => handleChange("name", e.target.value)} 
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300 placeholder-gray-400" 
              placeholder="Your name or brand" 
            />

            <label className="block text-sm font-medium text-purple-300 mb-3">🏢 Industry / Niche</label>
            <select
              value={input.industry}
              onChange={(e) => handleChange("industry", e.target.value)}
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300"
            >
              <option>Retail</option>
              <option>Food & Beverage</option>
              <option>Technology</option>
              <option>SaaS</option>
              <option>Healthcare</option>
              <option>Education</option>
              <option>Fintech</option>
              <option>Service</option>
              <option>Fashion</option>
              <option>Other</option>
            </select>

            <label className="block text-sm font-medium text-purple-300 mb-3">📈 Years of Experience</label>
            <input 
              type="number" 
              value={input.experienceYears} 
              onChange={(e) => handleChange("experienceYears", Number(e.target.value))} 
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300" 
              min="0"
              max="50"
            />

            <label className="block text-sm font-medium text-purple-300 mb-3">💰 Investment Budget (PKR)</label>
            <input 
              type="number" 
              value={input.budgetPKR} 
              onChange={(e) => handleChange("budgetPKR", Number(e.target.value))} 
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300" 
              step="10000"
              min="10000"
            />

            <label className="block text-sm font-medium text-purple-300 mb-3">🎯 Primary Business Goal</label>
            <select 
              value={input.goal} 
              onChange={(e) => handleChange("goal", e.target.value)} 
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300"
            >
              <option>Earn revenue / Start small / Validate idea</option>
              <option>Build scalable product</option>
              <option>Side income / Freelance</option>
              <option>Acquire customers quickly</option>
              <option>Raise investment funding</option>
            </select>

            <label className="block text-sm font-medium text-purple-300 mb-3">🎭 Target Audience</label>
            <input 
              value={input.targetAudience} 
              onChange={(e) => handleChange("targetAudience", e.target.value)} 
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-6 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300" 
              placeholder="describe who you'll sell to" 
            />

            <label className="block text-sm font-medium text-purple-300 mb-3">🌍 Business Location</label>
            <select
              value={input.location}
              onChange={(e) => handleChange("location", e.target.value)}
              className="w-full p-4 rounded-xl bg-gray-800/80 backdrop-blur border border-purple-500/30 mb-8 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300"
            >
              <option>Pakistan</option>
              <option>Karachi</option>
              <option>Lahore</option>
              <option>Islamabad</option>
              <option>Rawalpindi</option>
              <option>Faisalabad</option>
              <option>Multan</option>
              <option>Peshawar</option>
              <option>Quetta</option>
            </select>

            <div className="flex gap-4 mb-6">
              <button 
                type="button" 
                onClick={onGenerate} 
                className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 text-white font-bold shadow-2xl hover:from-purple-500 hover:via-blue-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 hover:shadow-purple-500/25"
                disabled={loading}
              >
                {loading ? "🔮 AI Computing..." : "� Generate VIP Analysis"}
              </button>
              <button 
                type="button" 
                onClick={() => { setInput(defaultInput); toast("🔄 Profile reset"); }} 
                className="px-6 py-4 rounded-xl bg-gray-700/80 backdrop-blur hover:bg-gray-600/80 transition-all duration-300 border border-gray-500/30"
              >
                🔄
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-purple-600/10 p-6 rounded-2xl border border-purple-400/20 backdrop-blur">
              <div className="flex items-center mb-3">
                <span className="text-2xl mr-3">✨</span>
                <span className="font-bold text-purple-300">Premium AI Features</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-purple-400">🇵🇰</span>
                  <span className="text-gray-300">Pakistani market intelligence</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">⚔️</span>
                  <span className="text-gray-300">Competitor analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-green-400">📊</span>
                  <span className="text-gray-300">Financial projections</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-400">⚖️</span>
                  <span className="text-gray-300">SWOT analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-pink-400">🤖</span>
                  <span className="text-gray-300">AI chatbot advisor</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-orange-400">📄</span>
                  <span className="text-gray-300">Business plan generator</span>
                </div>
              </div>
            </div>
          </form>

          {/* Main Content Area */}
          <div className="xl:col-span-3 space-y-6">
            {/* Tabs */}
            {/* Tabs */}
            {current && (
              <div className="bg-gradient-to-r from-gray-800/90 via-purple-900/20 to-gray-800/90 backdrop-blur-xl p-2 rounded-2xl border border-purple-500/30 shadow-2xl">
                <div className="flex space-x-2">
                  {[
                    { id: 'overview', label: '📊 Executive Overview', icon: '📊' },
                    { id: 'analysis', label: '🎯 Market Intelligence', icon: '🎯' },
                    { id: 'financials', label: '💰 Financial Projections', icon: '💰' },
                    { id: 'swot', label: '⚖️ Strategic Analysis', icon: '⚖️' },
                    { id: 'dashboard', label: '📈 VIP Dashboard', icon: '📈' },
                    { id: 'plan', label: '📄 Business Plan', icon: '📄' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 py-4 px-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                          : 'text-gray-300 hover:text-white hover:bg-gray-700/50 border border-gray-600/30'
                      }`}
                    >
                      <div className="text-sm">{tab.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}            {/* Content Display */}
            <div className="bg-gradient-to-br from-gray-900/95 via-purple-900/10 to-gray-900/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-purple-500/30 min-h-[600px]">
              {!current && (
                <div className="flex flex-col items-center justify-center h-96 text-center">
                  <div className="text-8xl mb-6 animate-pulse">👑</div>
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">VIP AI Business Intelligence</h2>
                  <p className="text-gray-300 max-w-md text-lg leading-relaxed">
                    Complete your executive profile and experience <strong>premium AI-powered business intelligence</strong> tailored for Pakistani market leaders.
                  </p>
                  <div className="mt-6 flex space-x-2">
                    <span className="bg-purple-600/20 text-purple-300 px-4 py-2 rounded-full text-sm border border-purple-500/30">Executive Grade</span>
                    <span className="bg-blue-600/20 text-blue-300 px-4 py-2 rounded-full text-sm border border-blue-500/30">AI-Powered</span>
                    <span className="bg-yellow-600/20 text-yellow-300 px-4 py-2 rounded-full text-sm border border-yellow-500/30">Market Leader</span>
                  </div>
                </div>
              )}

              {current && activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{current.title}</h3>
                      <p className="text-gray-300 text-lg">{current.summary}</p>
                      {current.marketIntelligence && (
                        <div className="mt-4 flex items-center space-x-6">
                          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-4 py-2 rounded-lg border border-green-500/30">
                            <span className="text-green-400 font-semibold">Opportunity Score: {current.marketIntelligence.opportunityScore}/10</span>
                          </div>
                          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 px-4 py-2 rounded-lg border border-blue-500/30">
                            <span className="text-blue-400 font-semibold">Market: {current.marketIntelligence.growthTrend}</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={onCopyJSON} 
                        className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
                      >
                        📋 Copy JSON
                      </button>
                      <button 
                        onClick={onDownloadTxt} 
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 transition-all"
                      >
                        📄 Download Plan
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-yellow-400 mb-3">🎯 MVP Features</h4>
                      <ul className="space-y-2">
                        {current.mvp.map((m, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-yellow-400 mr-2">•</span>
                            <span className="text-sm">{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-green-400 mb-3">💰 Revenue Streams</h4>
                      <ul className="space-y-2">
                        {current.revenueStreams.map((r, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-green-400 mr-2">•</span>
                            <span className="text-sm">{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-blue-400 mb-3">📈 Marketing Strategy</h4>
                      <ol className="space-y-2">
                        {current.marketingChannels.map((c, i) => (
                          <li key={i} className="flex items-start text-sm">
                            <span className="text-blue-400 mr-2 font-mono">{i+1}.</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-purple-400 mb-3">💸 Investment</h4>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-purple-400">
                          {formatCurrency(current.estimatedCostPKR)}
                        </div>
                        <div className="text-sm text-gray-400">Recommended investment</div>
                        {current.financialProjections && (
                          <div className="mt-3 pt-3 border-t border-gray-600">
                            <div className="text-sm">
                              <div>Break-even: <span className="text-purple-400 font-semibold">Month {current.financialProjections.breakEvenMonth}</span></div>
                              <div>ROI: <span className="text-purple-400 font-semibold">{formatPercentage(current.financialProjections.roiProjection)}</span></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-orange-400 mb-3">⏱️ Timeline</h4>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-orange-400">
                          {current.timelineWeeks} weeks
                        </div>
                        <div className="text-sm text-gray-400">To validated MVP</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 p-5 rounded-xl border border-red-500/30">
                    <h4 className="font-semibold text-red-400 mb-3">⚠️ Risk Assessment</h4>
                    <ul className="space-y-2">
                      {current.risks.map((r, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-red-400 mr-2">⚠</span>
                          <span className="text-sm">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-5 rounded-xl border border-green-500/30">
                    <h4 className="font-semibold text-green-400 mb-3">🚀 Next Action Steps</h4>
                    <ol className="space-y-3">
                      {current.nextSteps.map((s, i) => (
                        <li key={i} className="flex items-start">
                          <span className="bg-green-500 text-black rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                            {i+1}
                          </span>
                          <span className="text-sm flex-1">{s}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {current && activeTab === 'analysis' && current.competitorAnalysis && current.marketIntelligence && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-4">🎯 Market & Competitive Analysis</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-6 rounded-xl border border-blue-500/30">
                      <h4 className="font-semibold text-blue-400 mb-4">🏢 Market Intelligence</h4>
                      <div className="space-y-3">
                        <div>
                          <span className="text-gray-400">Market Size:</span>
                          <div className="text-white font-semibold">{current.marketIntelligence.marketSize}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Growth Trend:</span>
                          <div className="text-white font-semibold">{current.marketIntelligence.growthTrend}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Opportunity Score:</span>
                          <div className="text-blue-400 font-bold text-xl">{current.marketIntelligence.opportunityScore}/10</div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 p-6 rounded-xl border border-red-500/30">
                      <h4 className="font-semibold text-red-400 mb-4">👥 Competition Analysis</h4>
                      <div className="space-y-3">
                        <div>
                          <span className="text-gray-400">Threat Level:</span>
                          <div className={`font-semibold ${
                            current.competitorAnalysis.threatLevel === 'High' ? 'text-red-400' :
                            current.competitorAnalysis.threatLevel === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                          }`}>{current.competitorAnalysis.threatLevel}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Main Competitors:</span>
                          <ul className="mt-2 space-y-1">
                            {current.competitorAnalysis.mainCompetitors.map((comp, i) => (
                              <li key={i} className="text-sm">• {comp}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-6 rounded-xl border border-green-500/30">
                      <h4 className="font-semibold text-green-400 mb-4">🎯 Market Gaps</h4>
                      <ul className="space-y-2">
                        {current.competitorAnalysis.marketGap.map((gap, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-green-400 mr-2">💡</span>
                            <span className="text-sm">{gap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500/10 to-violet-500/10 p-6 rounded-xl border border-purple-500/30">
                      <h4 className="font-semibold text-purple-400 mb-4">⚡ Your Advantages</h4>
                      <ul className="space-y-2">
                        {current.competitorAnalysis.competitiveAdvantages.map((adv, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-purple-400 mr-2">🚀</span>
                            <span className="text-sm">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 p-6 rounded-xl border border-yellow-500/30">
                    <h4 className="font-semibold text-yellow-400 mb-4">📊 Seasonality Insights</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {current.marketIntelligence.seasonality.map((insight, i) => (
                        <div key={i} className="bg-gray-800 p-4 rounded-lg">
                          <span className="text-sm">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6 rounded-xl border border-cyan-500/30">
                    <h4 className="font-semibold text-cyan-400 mb-4">🎯 Target Market Insights</h4>
                    <div className="space-y-2">
                      {current.marketIntelligence.targetMarketInsights.map((insight, i) => (
                        <div key={i} className="flex items-start">
                          <span className="text-cyan-400 mr-2">📌</span>
                          <span className="text-sm">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {current && activeTab === 'financials' && current.financialProjections && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-4">💰 Financial Projections & Analysis</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-xl text-white">
                      <div className="text-2xl font-bold">{formatCurrency(current.financialProjections.monthlyProjections.reduce((sum, m) => sum + m.revenue, 0))}</div>
                      <div className="text-sm opacity-90">12-Month Revenue</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-4 rounded-xl text-white">
                      <div className="text-2xl font-bold">Month {current.financialProjections.breakEvenMonth}</div>
                      <div className="text-sm opacity-90">Break-even Point</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-violet-600 p-4 rounded-xl text-white">
                      <div className="text-2xl font-bold">{formatPercentage(current.financialProjections.roiProjection)}</div>
                      <div className="text-sm opacity-90">ROI Projection</div>
                    </div>
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-xl text-white">
                      <div className="text-2xl font-bold">{formatCurrency(current.financialProjections.fundingNeeds)}</div>
                      <div className="text-sm opacity-90">Funding Gap</div>
                    </div>
                  </div>

                  <div className="bg-gray-900 p-6 rounded-xl border border-gray-600">
                    <h4 className="font-semibold mb-4">📈 Monthly Financial Projections</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left p-2">Month</th>
                            <th className="text-right p-2">Revenue</th>
                            <th className="text-right p-2">Expenses</th>
                            <th className="text-right p-2">Profit/Loss</th>
                            <th className="text-right p-2">Cumulative</th>
                          </tr>
                        </thead>
                        <tbody>
                          {current.financialProjections.monthlyProjections.map((projection, i) => {
                            const cumulative = current.financialProjections!.monthlyProjections
                              .slice(0, i + 1)
                              .reduce((sum, m) => sum + m.profit, 0);
                            return (
                              <tr key={i} className="border-b border-gray-800">
                                <td className="p-2 font-medium">Month {projection.month}</td>
                                <td className="text-right p-2 text-green-400">{formatCurrency(projection.revenue)}</td>
                                <td className="text-right p-2 text-red-400">{formatCurrency(projection.expenses)}</td>
                                <td className={`text-right p-2 font-semibold ${projection.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                  {formatCurrency(projection.profit)}
                                </td>
                                <td className={`text-right p-2 font-semibold ${cumulative >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                  {formatCurrency(cumulative)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-yellow-400 mb-4">💡 Financial Insights</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Peak Monthly Revenue:</span>
                          <span className="font-semibold text-green-400">
                            {formatCurrency(Math.max(...current.financialProjections.monthlyProjections.map(m => m.revenue)))}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Average Monthly Expenses:</span>
                          <span className="font-semibold text-red-400">
                            {formatCurrency(current.financialProjections.monthlyProjections.reduce((sum, m) => sum + m.expenses, 0) / 12)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Investment Needed:</span>
                          <span className="font-semibold text-blue-400">
                            {formatCurrency(current.estimatedCostPKR + current.financialProjections.fundingNeeds)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-600">
                      <h4 className="font-semibold text-cyan-400 mb-4">📊 Key Ratios</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Revenue Growth Rate:</span>
                          <span className="font-semibold text-green-400">15% monthly</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Profit Margin (Year 1):</span>
                          <span className="font-semibold">
                            {formatPercentage(
                              (current.financialProjections.monthlyProjections.reduce((sum, m) => sum + m.profit, 0) / 
                               current.financialProjections.monthlyProjections.reduce((sum, m) => sum + m.revenue, 0)) * 100
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cash Flow Positive:</span>
                          <span className="font-semibold text-green-400">Month {current.financialProjections.breakEvenMonth}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {current && activeTab === 'swot' && current.swotAnalysis && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-4">⚖️ SWOT Analysis</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 p-6 rounded-xl border border-green-500/30">
                      <h4 className="font-semibold text-green-400 mb-4 flex items-center">
                        💪 Strengths
                      </h4>
                      <ul className="space-y-2">
                        {current.swotAnalysis.strengths.map((strength, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-green-400 mr-2">✓</span>
                            <span className="text-sm">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 p-6 rounded-xl border border-red-500/30">
                      <h4 className="font-semibold text-red-400 mb-4 flex items-center">
                        ⚠️ Weaknesses
                      </h4>
                      <ul className="space-y-2">
                        {current.swotAnalysis.weaknesses.map((weakness, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-red-400 mr-2">!</span>
                            <span className="text-sm">{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-6 rounded-xl border border-blue-500/30">
                      <h4 className="font-semibold text-blue-400 mb-4 flex items-center">
                        🚀 Opportunities
                      </h4>
                      <ul className="space-y-2">
                        {current.swotAnalysis.opportunities.map((opportunity, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-blue-400 mr-2">→</span>
                            <span className="text-sm">{opportunity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 p-6 rounded-xl border border-orange-500/30">
                      <h4 className="font-semibold text-orange-400 mb-4 flex items-center">
                        ⚡ Threats
                      </h4>
                      <ul className="space-y-2">
                        {current.swotAnalysis.threats.map((threat, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-orange-400 mr-2">⚠</span>
                            <span className="text-sm">{threat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-500/10 to-violet-500/10 p-6 rounded-xl border border-purple-500/30">
                    <h4 className="font-semibold text-purple-400 mb-4">🎯 Strategic Recommendations</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-green-400 mb-2">Leverage Strengths:</h5>
                        <ul className="text-sm space-y-1">
                          <li>• Build on existing expertise and experience</li>
                          <li>• Use local market knowledge as competitive advantage</li>
                          <li>• Capitalize on available funding for rapid growth</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-blue-400 mb-2">Seize Opportunities:</h5>
                        <ul className="text-sm space-y-1">
                          <li>• Enter growing digital market early</li>
                          <li>• Target underserved customer segments</li>
                          <li>• Form strategic partnerships for expansion</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-red-400 mb-2">Address Weaknesses:</h5>
                        <ul className="text-sm space-y-1">
                          <li>• Invest in skill development and training</li>
                          <li>• Build strong brand recognition gradually</li>
                          <li>• Implement efficient operational systems</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold text-orange-400 mb-2">Mitigate Threats:</h5>
                        <ul className="text-sm space-y-1">
                          <li>• Diversify revenue streams for stability</li>
                          <li>• Build strong customer relationships</li>
                          <li>• Stay agile and adapt to market changes</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {current && activeTab === 'dashboard' && (
                <BusinessDashboard recommendation={current} />
              )}

              {current && activeTab === 'plan' && (
                <BusinessPlanGenerator
                  recommendation={current}
                  userData={input}
                  onDownloadPDF={() => toast("📄 Business plan generated!")}
                />
              )}

              {current && (
                <div className="bg-gray-900 p-6 rounded-xl border border-gray-600 mt-6">
                  <details className="cursor-pointer">
                    <summary className="font-semibold text-yellow-400 mb-2">🤖 AI Reasoning & Methodology</summary>
                    <pre className="whitespace-pre-wrap mt-4 text-sm text-gray-300 leading-relaxed">
                      {current.reasoning}
                    </pre>
                  </details>
                </div>
              )}
            </div>

            {/* History Section */}
            <div className="bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-xl">📚 Recommendation History</h3>
                <div className="flex gap-3">
                  <button 
                    onClick={() => { 
                      if (history.length) { 
                        setCurrent(history[0]); 
                        toast('📂 Loaded latest recommendation from history'); 
                      } 
                    }} 
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors"
                  >
                    Load Latest
                  </button>
                  <button 
                    onClick={clearHistory} 
                    className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {history.length === 0 && (
                  <div className="col-span-full text-center py-8 text-gray-400">
                    <div className="text-4xl mb-2">📝</div>
                    <p>No saved recommendations yet. Generate your first AI-powered business plan!</p>
                  </div>
                )}
                
                {history.map((h, i) => (
                  <div key={i} className="bg-gray-900 p-4 rounded-xl border border-gray-600 hover:border-gray-500 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="font-semibold text-sm truncate">{h.title}</div>
                        <div className="text-xs text-gray-400 mt-1 line-clamp-2">{h.summary}</div>
                        {h.marketIntelligence && (
                          <div className="mt-2 text-xs">
                            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded">
                              Score: {h.marketIntelligence.opportunityScore}/10
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button 
                        onClick={() => setCurrent(h)} 
                        className="flex-1 px-3 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-xs transition-colors"
                      >
                        📊 View Analysis
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="text-center text-gray-300 mt-12 py-8 border-t border-purple-500/20 bg-gradient-to-r from-gray-900/50 via-purple-900/20 to-gray-900/50 rounded-2xl backdrop-blur">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-4 space-x-3">
              <span className="text-3xl">👑</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">VIP AI Business Intelligence Suite</span>
              <span className="text-3xl">👑</span>
            </div>
            <p className="text-lg leading-relaxed text-gray-300 mb-4">
              Premium AI-powered business intelligence • Pakistani market expertise • Executive-grade insights
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <span className="bg-purple-600/20 text-purple-300 px-4 py-2 rounded-full border border-purple-500/30">Advanced AI Algorithms</span>
              <span className="bg-blue-600/20 text-blue-300 px-4 py-2 rounded-full border border-blue-500/30">Pakistani Market Data</span>
              <span className="bg-yellow-600/20 text-yellow-300 px-4 py-2 rounded-full border border-yellow-500/30">Executive Consulting</span>
            </div>
          </div>
        </footer>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 right-6 space-y-3">
          <button
            onClick={() => setIsChatbotOpen(true)}
            className="w-16 h-16 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center text-white text-2xl hover:scale-110 transform border border-purple-400/30 backdrop-blur"
            title="VIP AI Assistant"
          >
            🤖
          </button>
          
          {current && (
            <button
              onClick={() => {
                const validation = validateBusinessIdea(input);
                toast(`👑 VIP Business Score: ${validation.score}/10 ${validation.isValid ? '✅ Premium Grade' : '⚠️ Needs Enhancement'}`);
              }}
              className="w-16 h-16 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 rounded-2xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 flex items-center justify-center text-white text-2xl hover:scale-110 transform border border-green-400/30 backdrop-blur"
              title="Executive Validation"
            >
              ✅
            </button>
          )}
        </div>

        {/* AI Chatbot */}
        <AIChatbot
          userData={input}
          onClose={() => setIsChatbotOpen(false)}
          isOpen={isChatbotOpen}
        />
      </div>
    </main>
  );
}
