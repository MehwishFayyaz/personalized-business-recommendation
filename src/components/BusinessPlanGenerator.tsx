import React from 'react';
import { Recommendation, InputData } from '../lib/ai/types';
import { formatCurrency, formatPercentage } from '../lib/ai/utils';

interface BusinessPlanGeneratorProps {
  recommendation: Recommendation;
  userData: InputData;
  onDownloadPDF: () => void;
}

export default function BusinessPlanGenerator({ recommendation, userData, onDownloadPDF }: BusinessPlanGeneratorProps) {
  
  const generateExecutiveSummary = () => {
    return `
**EXECUTIVE SUMMARY**

${recommendation.title}

**Business Overview:**
${userData.name || 'The Company'} is a ${userData.industry.toLowerCase()} business targeting ${userData.targetAudience} in ${userData.location}. With ${userData.experienceYears} years of industry experience and an initial investment of ${formatCurrency(userData.budgetPKR)}, the business aims to ${userData.goal.toLowerCase()}.

**Market Opportunity:**
${recommendation.marketIntelligence ? `The ${userData.industry} market in ${userData.location} presents a significant opportunity with an opportunity score of ${recommendation.marketIntelligence.opportunityScore}/10. The market is currently ${recommendation.marketIntelligence.growthTrend.toLowerCase()}, with a total addressable market of ${recommendation.marketIntelligence.marketSize}.` : 'Market analysis indicates strong potential for growth in the targeted segment.'}

**Financial Highlights:**
${recommendation.financialProjections ? `
- Projected 12-month revenue: ${formatCurrency(recommendation.financialProjections.monthlyProjections.reduce((sum, m) => sum + m.revenue, 0))}
- Break-even timeline: Month ${recommendation.financialProjections.breakEvenMonth}
- Expected ROI: ${formatPercentage(recommendation.financialProjections.roiProjection)}
- Initial funding requirement: ${formatCurrency(recommendation.estimatedCostPKR)}
` : `
- Initial investment: ${formatCurrency(recommendation.estimatedCostPKR)}
- Timeline to MVP: ${recommendation.timelineWeeks} weeks
`}

**Competitive Advantage:**
${recommendation.competitorAnalysis ? recommendation.competitorAnalysis.competitiveAdvantages.slice(0, 3).map(adv => `• ${adv}`).join('\n') : 'Strong positioning based on local market expertise and customer-focused approach.'}

**Next Steps:**
The business will focus on ${recommendation.nextSteps.slice(0, 3).map(step => step.toLowerCase()).join(', ')}, with a target launch timeline of ${recommendation.timelineWeeks} weeks.
    `.trim();
  };

  const generateBusinessDescription = () => {
    return `
**BUSINESS DESCRIPTION**

**Industry Overview:**
The ${userData.industry} industry in Pakistan represents a significant market opportunity. Our analysis indicates ${recommendation.marketIntelligence?.growthTrend || 'stable'} growth trends with increasing digital adoption and changing consumer preferences.

**Business Model:**
${recommendation.summary}

**Target Market:**
Primary target audience consists of ${userData.targetAudience} in ${userData.location}. ${recommendation.marketIntelligence ? recommendation.marketIntelligence.targetMarketInsights.map(insight => `• ${insight}`).join('\n') : ''}

**Value Proposition:**
Our unique value proposition centers on:
${recommendation.competitorAnalysis ? recommendation.competitorAnalysis.marketGap.map(gap => `• ${gap}`).join('\n') : '• Localized solutions tailored for Pakistani market\n• Competitive pricing and superior customer service\n• Strong understanding of local customer needs'}

**Products/Services:**
Core offerings include:
${recommendation.mvp.map(feature => `• ${feature}`).join('\n')}
    `.trim();
  };

  const generateMarketingPlan = () => {
    return `
**MARKETING & SALES STRATEGY**

**Market Analysis:**
${recommendation.marketIntelligence ? `
Market Size: ${recommendation.marketIntelligence.marketSize}
Market Trend: ${recommendation.marketIntelligence.growthTrend}
Opportunity Score: ${recommendation.marketIntelligence.opportunityScore}/10
` : 'Comprehensive market analysis indicates strong potential for growth.'}

**Competitive Landscape:**
${recommendation.competitorAnalysis ? `
Main competitors include: ${recommendation.competitorAnalysis.mainCompetitors.join(', ')}
Threat Level: ${recommendation.competitorAnalysis.threatLevel}
Market gaps identified: ${recommendation.competitorAnalysis.marketGap.join(', ')}
` : 'Analysis of competitive landscape shows opportunities for differentiation.'}

**Marketing Channels:**
Our go-to-market strategy leverages multiple channels:
${recommendation.marketingChannels.map((channel, i) => `${i + 1}. ${channel}`).join('\n')}

**Customer Acquisition Strategy:**
- Initial focus on ${userData.targetAudience} through targeted digital marketing
- Building trust through testimonials and referrals
- Leveraging social media and local partnerships
- Performance tracking and optimization of marketing spend

**Sales Projections:**
${recommendation.financialProjections ? `
Monthly revenue projections show growth from ${formatCurrency(recommendation.financialProjections.monthlyProjections[0].revenue)} in month 1 to ${formatCurrency(recommendation.financialProjections.monthlyProjections[11].revenue)} in month 12.
` : `Targeting sustainable revenue growth with estimated ${formatCurrency(recommendation.estimatedCostPKR)} investment return.`}
    `.trim();
  };

  const generateOperationsPlan = () => {
    return `
**OPERATIONS PLAN**

**Operational Structure:**
The business will operate with a lean structure focusing on core competencies and outsourcing non-critical functions where cost-effective.

**Key Activities:**
${recommendation.mvp.map(activity => `• ${activity}`).join('\n')}

**Timeline & Milestones:**
- Weeks 1-4: Business setup, legal compliance, and initial team recruitment
- Weeks 5-${Math.ceil(recommendation.timelineWeeks/2)}: MVP development and initial testing
- Weeks ${Math.ceil(recommendation.timelineWeeks/2)+1}-${recommendation.timelineWeeks}: Launch preparation and market validation
- Week ${recommendation.timelineWeeks}+: Full market launch and scaling

**Risk Management:**
Key risks and mitigation strategies:
${recommendation.risks.map(risk => `• ${risk}`).join('\n')}

**Quality Control:**
- Regular performance monitoring and customer feedback collection
- Continuous improvement processes
- Compliance with local regulations and industry standards
    `.trim();
  };

  const generateFinancialProjections = () => {
    if (!recommendation.financialProjections) {
      return `
**FINANCIAL PROJECTIONS**

**Investment Requirements:**
- Initial Capital: ${formatCurrency(recommendation.estimatedCostPKR)}
- Working Capital: ${formatCurrency(Math.round(recommendation.estimatedCostPKR * 0.3))}
- Contingency (20%): ${formatCurrency(Math.round(recommendation.estimatedCostPKR * 0.2))}

**Revenue Model:**
${recommendation.revenueStreams.map(stream => `• ${stream}`).join('\n')}

**Break-even Analysis:**
Based on industry benchmarks and market analysis, break-even is projected within ${recommendation.timelineWeeks} weeks of operations.

**Funding Requirements:**
Total funding requirement: ${formatCurrency(recommendation.estimatedCostPKR)}
      `.trim();
    }

    const { monthlyProjections, breakEvenMonth, roiProjection, fundingNeeds } = recommendation.financialProjections;
    
    return `
**FINANCIAL PROJECTIONS**

**Investment Summary:**
- Initial Investment: ${formatCurrency(recommendation.estimatedCostPKR)}
- Additional Funding Needs: ${formatCurrency(fundingNeeds)}
- Total Capital Requirement: ${formatCurrency(recommendation.estimatedCostPKR + fundingNeeds)}

**Revenue Projections (12 Months):**
${monthlyProjections.map(m => 
  `Month ${m.month}: Revenue ${formatCurrency(m.revenue)}, Expenses ${formatCurrency(m.expenses)}, Net ${formatCurrency(m.profit)}`
).join('\n')}

**Key Financial Metrics:**
- Total Projected Revenue (Year 1): ${formatCurrency(monthlyProjections.reduce((sum, m) => sum + m.revenue, 0))}
- Total Projected Expenses (Year 1): ${formatCurrency(monthlyProjections.reduce((sum, m) => sum + m.expenses, 0))}
- Net Profit (Year 1): ${formatCurrency(monthlyProjections.reduce((sum, m) => sum + m.profit, 0))}
- Break-even Month: ${breakEvenMonth}
- ROI Projection: ${formatPercentage(roiProjection)}

**Revenue Streams:**
${recommendation.revenueStreams.map(stream => `• ${stream}`).join('\n')}

**Break-even Analysis:**
The business is projected to achieve break-even in month ${breakEvenMonth}, with positive cash flow thereafter.
    `.trim();
  };

  const generateManagementTeam = () => {
    return `
**MANAGEMENT & ORGANIZATION**

**Founder Profile:**
${userData.name || 'Founder'} brings ${userData.experienceYears} years of experience in the ${userData.industry} industry, with deep understanding of the ${userData.location} market.

**Organizational Structure:**
Initial lean team structure with plans to scale based on growth milestones:
- Founder/CEO: Strategic leadership and business development
- Operations: Day-to-day business operations and customer service
- Marketing: Digital marketing and customer acquisition
- Technology: Product development and technical infrastructure (if applicable)

**Advisory Board:**
Plans to establish advisory board with:
- Industry experts from ${userData.industry} sector
- Local business leaders and mentors
- Legal and financial advisors
- Technology advisors (if applicable)

**Human Resources:**
Recruitment strategy focuses on local talent with:
- Competitive compensation packages
- Performance-based incentives
- Growth and development opportunities
- Strong company culture and values
    `.trim();
  };

  const generateAppendix = () => {
    return `
**APPENDICES**

**Appendix A: Market Research Data**
${recommendation.marketIntelligence ? `
- Market Size Analysis: ${recommendation.marketIntelligence.marketSize}
- Seasonal Patterns: ${recommendation.marketIntelligence.seasonality.join('; ')}
- Target Market Insights: ${recommendation.marketIntelligence.targetMarketInsights.join('; ')}
` : 'Detailed market research and analysis supporting business assumptions.'}

**Appendix B: Competitive Analysis**
${recommendation.competitorAnalysis ? `
- Main Competitors: ${recommendation.competitorAnalysis.mainCompetitors.join(', ')}
- Market Gaps: ${recommendation.competitorAnalysis.marketGap.join(', ')}
- Competitive Advantages: ${recommendation.competitorAnalysis.competitiveAdvantages.join(', ')}
- Threat Assessment: ${recommendation.competitorAnalysis.threatLevel}
` : 'Comprehensive competitive landscape analysis and positioning strategy.'}

**Appendix C: SWOT Analysis**
${recommendation.swotAnalysis ? `
Strengths: ${recommendation.swotAnalysis.strengths.join(', ')}
Weaknesses: ${recommendation.swotAnalysis.weaknesses.join(', ')}
Opportunities: ${recommendation.swotAnalysis.opportunities.join(', ')}
Threats: ${recommendation.swotAnalysis.threats.join(', ')}
` : 'Strategic SWOT analysis identifying internal and external factors.'}

**Appendix D: Financial Models**
- Detailed monthly cash flow projections
- Sensitivity analysis for key assumptions
- Scenario planning (best case, worst case, most likely)

**Appendix E: Implementation Timeline**
${recommendation.nextSteps.map((step, i) => `${i + 1}. ${step}`).join('\n')}
    `.trim();
  };

  const fullBusinessPlan = `
# BUSINESS PLAN
## ${recommendation.title}

### Prepared for: ${userData.name || 'Entrepreneur'}
### Date: ${new Date().toLocaleDateString()}
### Location: ${userData.location}

---

## TABLE OF CONTENTS

1. Executive Summary
2. Business Description  
3. Marketing & Sales Strategy
4. Operations Plan
5. Management & Organization
6. Financial Projections
7. Appendices

---

${generateExecutiveSummary()}

---

${generateBusinessDescription()}

---

${generateMarketingPlan()}

---

${generateOperationsPlan()}

---

${generateManagementTeam()}

---

${generateFinancialProjections()}

---

${generateAppendix()}

---

## CONCLUSION

This comprehensive business plan outlines a strategic approach to launching and scaling ${userData.name || 'the business'} in the ${userData.industry} industry. With a total investment of ${formatCurrency(recommendation.estimatedCostPKR)} and a disciplined execution of the outlined strategy, the business is well-positioned to achieve its goals and generate sustainable returns.

The plan is based on thorough market analysis, competitive intelligence, and financial modeling. Regular review and updates of this plan are recommended as the business evolves and market conditions change.

---

**Document prepared using AI Business Intelligence Suite**
**All financial projections are estimates based on market analysis and should be regularly updated with actual performance data.**
  `.trim();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">📄 Complete Business Plan</h3>
        <button
          onClick={() => {
            const blob = new Blob([fullBusinessPlan], { type: 'text/markdown' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${userData.name || 'business'}-plan-${Date.now()}.md`;
            a.click();
            URL.revokeObjectURL(url);
          }}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-400 hover:to-purple-400 transition-all shadow-lg"
        >
          📥 Download Full Plan
        </button>
      </div>

      {/* Plan Preview */}
      <div className="bg-gray-900 rounded-xl border border-gray-600 max-h-96 overflow-y-auto">
        <div className="p-6">
          <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed">
            {fullBusinessPlan.substring(0, 2000)}...
          </pre>
          <div className="mt-4 text-center">
            <p className="text-gray-400 text-sm">Preview showing first 2000 characters. Download for complete plan.</p>
          </div>
        </div>
      </div>

      {/* Plan Sections Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: 'Executive Summary', icon: '📋', description: 'Business overview and key highlights' },
          { title: 'Market Analysis', icon: '📊', description: 'Industry insights and competitive landscape' },
          { title: 'Financial Projections', icon: '💰', description: '12-month financial forecasts and ROI' },
          { title: 'Marketing Strategy', icon: '📈', description: 'Customer acquisition and growth plans' },
          { title: 'Operations Plan', icon: '⚙️', description: 'Day-to-day operations and processes' },
          { title: 'Risk Assessment', icon: '⚠️', description: 'Risk identification and mitigation' }
        ].map((section, i) => (
          <div key={i} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-3">{section.icon}</span>
              <h4 className="font-semibold">{section.title}</h4>
            </div>
            <p className="text-sm text-gray-400">{section.description}</p>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 p-6 rounded-xl border border-green-500/30">
        <h4 className="font-semibold mb-4 text-green-400">📊 Plan Statistics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-green-400">{Math.round(fullBusinessPlan.length / 500)}</div>
            <div className="text-sm text-gray-400">Pages (approx)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-400">{recommendation.timelineWeeks}</div>
            <div className="text-sm text-gray-400">Weeks to Launch</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400">{formatCurrency(recommendation.estimatedCostPKR)}</div>
            <div className="text-sm text-gray-400">Investment</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-400">
              {recommendation.financialProjections ? `${recommendation.financialProjections.breakEvenMonth}M` : 'TBD'}
            </div>
            <div className="text-sm text-gray-400">Break-even</div>
          </div>
        </div>
      </div>
    </div>
  );
}