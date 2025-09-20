import React from 'react';
import { Recommendation } from '../lib/ai/types';
import { formatCurrency, formatPercentage } from '../lib/ai/utils';

interface BusinessDashboardProps {
  recommendation: Recommendation;
}

export default function BusinessDashboard({ recommendation }: BusinessDashboardProps) {
  const { financialProjections, marketIntelligence, competitorAnalysis } = recommendation;

  if (!financialProjections || !marketIntelligence) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-gray-400">Dashboard data not available for this recommendation.</p>
      </div>
    );
  }

  // Calculate key metrics
  const totalRevenue = financialProjections.monthlyProjections.reduce((sum, m) => sum + m.revenue, 0);
  const totalExpenses = financialProjections.monthlyProjections.reduce((sum, m) => sum + m.expenses, 0);
  const totalProfit = totalRevenue - totalExpenses;
  const maxRevenue = Math.max(...financialProjections.monthlyProjections.map(m => m.revenue));

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold mb-6">📊 Business Intelligence Dashboard</h3>
      
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Total Revenue (12M)</h4>
            <div className="text-2xl">💰</div>
          </div>
          <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
          <div className="text-sm opacity-90 mt-1">+15% monthly growth</div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Net Profit (12M)</h4>
            <div className="text-2xl">📈</div>
          </div>
          <div className="text-2xl font-bold">{formatCurrency(totalProfit)}</div>
          <div className="text-sm opacity-90 mt-1">{formatPercentage((totalProfit / totalRevenue) * 100)} margin</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-violet-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Market Score</h4>
            <div className="text-2xl">🎯</div>
          </div>
          <div className="text-2xl font-bold">{marketIntelligence.opportunityScore}/10</div>
          <div className="text-sm opacity-90 mt-1">{marketIntelligence.growthTrend} market</div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-xl text-white">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">Break-even</h4>
            <div className="text-2xl">⏰</div>
          </div>
          <div className="text-2xl font-bold">Month {financialProjections.breakEvenMonth}</div>
          <div className="text-sm opacity-90 mt-1">{formatPercentage(financialProjections.roiProjection)} ROI</div>
        </div>
      </div>

      {/* Revenue Projection Chart */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-600">
        <h4 className="font-semibold mb-4 flex items-center">
          📈 12-Month Revenue Projection
        </h4>
        <div className="space-y-3">
          {financialProjections.monthlyProjections.map((projection, i) => {
            const width = (projection.revenue / maxRevenue) * 100;
            const isProfit = projection.profit > 0;
            
            return (
              <div key={i} className="flex items-center space-x-4">
                <div className="w-16 text-sm font-medium">Month {projection.month}</div>
                <div className="flex-1 bg-gray-800 rounded-full h-8 relative overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${
                      isProfit ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-red-500 to-orange-500'
                    }`}
                    style={{ width: `${width}%` }}
                  />
                  <div className="absolute inset-0 flex items-center px-3 text-sm font-semibold">
                    <span className="text-white">{formatCurrency(projection.revenue)}</span>
                    <span className={`ml-auto ${isProfit ? 'text-green-200' : 'text-red-200'}`}>
                      {isProfit ? '+' : ''}{formatCurrency(projection.profit)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Market Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Intelligence */}
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-600">
          <h4 className="font-semibold mb-4 flex items-center text-blue-400">
            🌍 Market Intelligence
          </h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Market Size</span>
              <span className="font-semibold">{marketIntelligence.marketSize}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Growth Trend</span>
              <span className={`font-semibold ${
                marketIntelligence.growthTrend === 'Growing' ? 'text-green-400' : 
                marketIntelligence.growthTrend === 'Stable' ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {marketIntelligence.growthTrend}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Opportunity Score</span>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-yellow-400 to-green-500 h-full rounded-full"
                    style={{ width: `${marketIntelligence.opportunityScore * 10}%` }}
                  />
                </div>
                <span className="font-bold text-green-400">{marketIntelligence.opportunityScore}/10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Competition Analysis */}
        {competitorAnalysis && (
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-600">
            <h4 className="font-semibold mb-4 flex items-center text-red-400">
              ⚔️ Competitive Landscape
            </h4>
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-sm">Threat Level</span>
                <div className="flex items-center mt-1">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    competitorAnalysis.threatLevel === 'High' ? 'bg-red-500/20 text-red-400' :
                    competitorAnalysis.threatLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {competitorAnalysis.threatLevel}
                  </div>
                </div>
              </div>
              
              <div>
                <span className="text-gray-400 text-sm">Main Competitors ({competitorAnalysis.mainCompetitors.length})</span>
                <div className="mt-1 space-y-1">
                  {competitorAnalysis.mainCompetitors.slice(0, 3).map((competitor, i) => (
                    <div key={i} className="text-sm bg-gray-800 px-3 py-1 rounded">
                      {competitor}
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <span className="text-gray-400 text-sm">Market Gaps ({competitorAnalysis.marketGap.length})</span>
                <div className="mt-1 space-y-1">
                  {competitorAnalysis.marketGap.slice(0, 2).map((gap, i) => (
                    <div key={i} className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded">
                      💡 {gap}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Seasonality Chart */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-600">
        <h4 className="font-semibold mb-4 flex items-center text-purple-400">
          📅 Seasonal Business Patterns
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {marketIntelligence.seasonality.map((insight, i) => {
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const isHighSeason = insight.includes('peak') || insight.includes('surge') || insight.includes('high');
            
            return (
              <div key={i} className={`p-4 rounded-lg ${
                isHighSeason ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30' :
                'bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30'
              }`}>
                <div className="flex items-center mb-2">
                  <span className={`text-2xl mr-2 ${isHighSeason ? '📈' : '📊'}`}>
                    {isHighSeason ? '📈' : '📊'}
                  </span>
                  <span className={`font-semibold ${isHighSeason ? 'text-green-400' : 'text-blue-400'}`}>
                    {isHighSeason ? 'Peak Season' : 'Seasonal Trend'}
                  </span>
                </div>
                <p className="text-sm text-gray-300">{insight}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Success Factors */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 p-6 rounded-xl border border-yellow-500/30">
        <h4 className="font-semibold mb-4 flex items-center text-yellow-400">
          🎯 Key Success Metrics to Track
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl mb-2">💰</div>
            <div className="font-semibold text-sm">Monthly Revenue</div>
            <div className="text-xs text-gray-400 mt-1">Target: {formatCurrency(maxRevenue)}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">👥</div>
            <div className="font-semibold text-sm">Customer Acquisition</div>
            <div className="text-xs text-gray-400 mt-1">Cost per customer</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">📈</div>
            <div className="font-semibold text-sm">Market Share</div>
            <div className="text-xs text-gray-400 mt-1">Growth rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">💡</div>
            <div className="font-semibold text-sm">Innovation Index</div>
            <div className="text-xs text-gray-400 mt-1">Feature adoption</div>
          </div>
        </div>
      </div>
    </div>
  );
}