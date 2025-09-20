import { InputData, CompetitorAnalysis, SWOTAnalysis } from './types';
import { getIndustryInsights } from './market-intelligence';

export function analyzeCompetitors(data: InputData): CompetitorAnalysis {
  const industry = data.industry.toLowerCase();
  const location = data.location.toLowerCase();
  
  let mainCompetitors: string[] = [];
  let marketGap: string[] = [];
  let competitiveAdvantages: string[] = [];
  let threatLevel: 'Low' | 'Medium' | 'High' = 'Medium';
  
  // Industry-specific competitor analysis
  if (industry.includes('retail') || industry.includes('fashion')) {
    mainCompetitors = ['Daraz', 'Local retailers', 'Facebook/Instagram shops', 'Traditional markets'];
    marketGap = ['Personalized shopping experience', 'Quick local delivery', 'Premium customer service'];
    competitiveAdvantages = data.budgetPKR < 200000 ? 
      ['Lower overhead costs', 'Niche targeting', 'Personal relationships'] :
      ['Better inventory management', 'Brand building', 'Multi-channel presence'];
  } else if (industry.includes('food')) {
    mainCompetitors = ['Foodpanda', 'Local restaurants', 'Street food vendors', 'Careem NOW'];
    marketGap = ['Healthy food options', 'Authentic regional cuisine', 'Affordable gourmet'];
    competitiveAdvantages = ['Unique recipes', 'Local taste preferences', 'Direct customer relationships'];
  } else if (industry.includes('tech') || industry.includes('saas')) {
    mainCompetitors = ['International SaaS companies', 'Local software houses', 'Freelancers'];
    marketGap = ['Localized solutions', 'Affordable pricing for SMEs', 'Local language support'];
    competitiveAdvantages = ['Market understanding', 'Cost-effective solutions', 'Personalized support'];
  } else if (industry.includes('service')) {
    mainCompetitors = ['Established consultants', 'Large agencies', 'Freelance platforms'];
    marketGap = ['Specialized expertise', 'Quick turnaround', 'Fixed pricing models'];
    competitiveAdvantages = ['Specialized knowledge', 'Flexible approach', 'Personal attention'];
  }
  
  // Adjust threat level based on budget and experience
  if (data.budgetPKR < 100000 || data.experienceYears < 1) {
    threatLevel = 'High';
  } else if (data.budgetPKR > 500000 && data.experienceYears > 3) {
    threatLevel = 'Low';
  }
  
  return {
    mainCompetitors,
    marketGap,
    competitiveAdvantages,
    threatLevel
  };
}

export function generateSWOTAnalysis(data: InputData): SWOTAnalysis {
  const insights = getIndustryInsights(data.industry);
  
  // Strengths
  const strengths: string[] = [];
  if (data.experienceYears > 2) {
    strengths.push('Industry experience and knowledge');
  }
  if (data.budgetPKR > insights.avgStartupCost) {
    strengths.push('Adequate funding for market entry');
  }
  strengths.push('Local market understanding');
  strengths.push('Direct customer relationships');
  
  // Weaknesses
  const weaknesses: string[] = [];
  if (data.experienceYears < 2) {
    weaknesses.push('Limited industry experience');
  }
  if (data.budgetPKR < insights.avgStartupCost * 0.7) {
    weaknesses.push('Limited initial capital');
  }
  weaknesses.push('Building brand recognition');
  weaknesses.push('Scaling operations efficiently');
  
  // Opportunities
  const opportunities: string[] = [];
  opportunities.push('Growing digital adoption in Pakistan');
  opportunities.push('Increasing middle-class purchasing power');
  if (data.location.toLowerCase().includes('karachi') || 
      data.location.toLowerCase().includes('lahore') || 
      data.location.toLowerCase().includes('islamabad')) {
    opportunities.push('Large urban market with diverse needs');
  }
  opportunities.push('Government support for SME development');
  opportunities.push('Untapped rural markets');
  
  // Threats
  const threats: string[] = [];
  threats.push('Economic instability affecting consumer spending');
  threats.push('Intense competition from established players');
  threats.push('Regulatory changes impacting business operations');
  threats.push('Rising operational costs');
  if (data.industry.includes('tech')) {
    threats.push('Rapid technological changes');
  }
  
  return {
    strengths,
    weaknesses,
    opportunities,
    threats
  };
}

export function analyzeBrandPositioning(data: InputData): string[] {
  const industry = data.industry.toLowerCase();
  const positioning: string[] = [];
  
  if (data.budgetPKR < 200000) {
    positioning.push('Position as a cost-effective alternative to premium competitors');
    positioning.push('Focus on personalized service and attention to detail');
  } else {
    positioning.push('Build premium brand with superior quality and service');
    positioning.push('Establish thought leadership in the industry');
  }
  
  if (industry.includes('tech') || industry.includes('saas')) {
    positioning.push('Emphasize local market understanding and customization');
    positioning.push('Highlight security and data privacy for Pakistani businesses');
  }
  
  positioning.push('Leverage social media and digital marketing for brand building');
  positioning.push('Build trust through testimonials and case studies');
  
  return positioning;
}