// Utility functions for the business recommendation system

export function formatCurrency(amount: number): string {
  return `PKR ${amount.toLocaleString()}`;
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatRecommendationAsText(recommendation: any): string {
  let output = [
    recommendation.title,
    "\nEXECUTIVE SUMMARY:",
    recommendation.summary,
    "\nMVP FEATURES:",
    recommendation.mvp.map((m: string, i: number) => `${i + 1}. ${m}`).join("\n"),
    "\nREVENUE STREAMS:",
    recommendation.revenueStreams.map((r: string, i: number) => `${i + 1}. ${r}`).join("\n"),
    "\nMARKETING STRATEGY:",
    recommendation.marketingChannels.map((m: string, i: number) => `${i + 1}. ${m}`).join("\n"),
    "\nFINANCIAL OVERVIEW:",
    `Estimated Investment: ${formatCurrency(recommendation.estimatedCostPKR)}`,
    `Timeline to MVP: ${recommendation.timelineWeeks} weeks`,
    "\nRISK ASSESSMENT:",
    recommendation.risks.map((r: string, i: number) => `${i + 1}. ${r}`).join("\n"),
    "\nACTION PLAN:",
    recommendation.nextSteps.map((s: string, i: number) => `${i + 1}. ${s}`).join("\n"),
  ];

  // Add enhanced features if available
  if (recommendation.competitorAnalysis) {
    output.push(
      "\nCOMPETITOR ANALYSIS:",
      `Main Competitors: ${recommendation.competitorAnalysis.mainCompetitors.join(", ")}`,
      `Market Gap Opportunities: ${recommendation.competitorAnalysis.marketGap.join(", ")}`,
      `Competitive Advantages: ${recommendation.competitorAnalysis.competitiveAdvantages.join(", ")}`,
      `Threat Level: ${recommendation.competitorAnalysis.threatLevel}`
    );
  }

  if (recommendation.marketIntelligence) {
    output.push(
      "\nMARKET INTELLIGENCE:",
      `Market Size: ${recommendation.marketIntelligence.marketSize}`,
      `Growth Trend: ${recommendation.marketIntelligence.growthTrend}`,
      `Opportunity Score: ${recommendation.marketIntelligence.opportunityScore}/10`,
      `Seasonality: ${recommendation.marketIntelligence.seasonality.join("; ")}`
    );
  }

  if (recommendation.financialProjections) {
    output.push(
      "\nFINANCIAL PROJECTIONS:",
      `Break-even Timeline: Month ${recommendation.financialProjections.breakEvenMonth}`,
      `ROI Projection: ${formatPercentage(recommendation.financialProjections.roiProjection)}`,
      `Additional Funding Needs: ${formatCurrency(recommendation.financialProjections.fundingNeeds)}`
    );
  }

  if (recommendation.swotAnalysis) {
    output.push(
      "\nSWOT ANALYSIS:",
      "STRENGTHS:",
      recommendation.swotAnalysis.strengths.map((s: string, i: number) => `  • ${s}`).join("\n"),
      "WEAKNESSES:",
      recommendation.swotAnalysis.weaknesses.map((w: string, i: number) => `  • ${w}`).join("\n"),
      "OPPORTUNITIES:",
      recommendation.swotAnalysis.opportunities.map((o: string, i: number) => `  • ${o}`).join("\n"),
      "THREATS:",
      recommendation.swotAnalysis.threats.map((t: string, i: number) => `  • ${t}`).join("\n")
    );
  }

  output.push(
    "\nDETAILED REASONING:",
    recommendation.reasoning
  );

  return output.join("\n\n");
}

export function toast(message: string): void {
  try {
    const toastElement = document.createElement("div");
    toastElement.textContent = message;
    toastElement.style.position = "fixed";
    toastElement.style.top = "20px";
    toastElement.style.right = "20px";
    toastElement.style.padding = "16px 24px";
    toastElement.style.background = "linear-gradient(135deg, #7c3aed, #2563eb)";
    toastElement.style.color = "white";
    toastElement.style.borderRadius = "16px";
    toastElement.style.boxShadow = "0 20px 40px rgba(124, 58, 237, 0.4), 0 0 0 1px rgba(124, 58, 237, 0.3)";
    toastElement.style.zIndex = "1000";
    toastElement.style.fontSize = "14px";
    toastElement.style.fontWeight = "600";
    toastElement.style.backdropFilter = "blur(12px)";
    toastElement.style.border = "1px solid rgba(124, 58, 237, 0.3)";
    toastElement.style.animation = "slideInRight 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    
    // Add crown icon for VIP feel
    const crownIcon = document.createElement("span");
    crownIcon.textContent = "👑 ";
    crownIcon.style.marginRight = "8px";
    toastElement.insertBefore(crownIcon, toastElement.firstChild);
    
    document.body.appendChild(toastElement);
    
    setTimeout(() => {
      toastElement.style.animation = "slideOutRight 0.3s ease-in";
      setTimeout(() => toastElement.remove(), 300);
    }, 3500);
  } catch (error) {
    // Fallback to console if toast fails
    console.log(message);
  }
}

export function generateBusinessPlanPDF(recommendation: any): string {
  // Return formatted business plan content for PDF generation
  return formatRecommendationAsText(recommendation);
}

export function calculateROI(
  initialInvestment: number,
  monthlyRevenue: number,
  monthlyExpenses: number,
  months: number
): number {
  const totalRevenue = monthlyRevenue * months;
  const totalExpenses = monthlyExpenses * months;
  const netProfit = totalRevenue - totalExpenses - initialInvestment;
  
  return (netProfit / initialInvestment) * 100;
}

export function getIndustryBenchmarks(industry: string) {
  const benchmarks = {
    retail: {
      avgGrossMargin: 25,
      avgCustomerAcquisitionCost: 500,
      avgCustomerLifetimeValue: 5000,
      avgMonthlyChurn: 5
    },
    tech: {
      avgGrossMargin: 80,
      avgCustomerAcquisitionCost: 2000,
      avgCustomerLifetimeValue: 15000,
      avgMonthlyChurn: 8
    },
    service: {
      avgGrossMargin: 60,
      avgCustomerAcquisitionCost: 800,
      avgCustomerLifetimeValue: 8000,
      avgMonthlyChurn: 3
    },
    food: {
      avgGrossMargin: 30,
      avgCustomerAcquisitionCost: 300,
      avgCustomerLifetimeValue: 3000,
      avgMonthlyChurn: 12
    }
  };

  const key = Object.keys(benchmarks).find(k => industry.toLowerCase().includes(k));
  return key ? benchmarks[key as keyof typeof benchmarks] : benchmarks.service;
}

export function validateBusinessIdea(data: any): { isValid: boolean; issues: string[]; score: number } {
  const issues: string[] = [];
  let score = 10;

  // Budget validation
  if (data.budgetPKR < 50000) {
    issues.push("Budget may be too low for sustainable business launch");
    score -= 2;
  }

  // Market validation
  if (!data.targetAudience || data.targetAudience.length < 5) {
    issues.push("Target audience needs to be more specific");
    score -= 1;
  }

  // Experience validation
  if (data.experienceYears < 1 && data.budgetPKR > 500000) {
    issues.push("Consider starting smaller given limited experience");
    score -= 1;
  }

  // Industry-specific validations
  if (data.industry.toLowerCase().includes('tech') && data.experienceYears < 2) {
    issues.push("Tech industry typically requires more experience or technical co-founder");
    score -= 1;
  }

  return {
    isValid: issues.length < 3,
    issues,
    score: Math.max(0, score)
  };
}