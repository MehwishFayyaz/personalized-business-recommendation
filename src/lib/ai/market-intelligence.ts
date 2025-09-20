// Pakistani market data and industry insights
import { IndustryData } from './types';

export const pakistaniMarketData: IndustryData = {
  "retail": {
    avgStartupCost: 300000,
    successRate: 0.65,
    paybackPeriod: 8,
    popularBusinessModels: ["E-commerce + Local delivery", "Multi-brand retail", "Franchise model"],
    keySuccessFactors: ["Strong supply chain", "Local market knowledge", "Digital presence"],
    commonChallenges: ["Inventory management", "Cash flow", "Competition from large retailers"],
    marketTrends: ["Online-to-offline integration", "Social commerce", "Sustainable products"]
  },
  "food": {
    avgStartupCost: 500000,
    successRate: 0.55,
    paybackPeriod: 12,
    popularBusinessModels: ["Cloud kitchen", "Food truck", "Catering service", "Restaurant franchise"],
    keySuccessFactors: ["Food quality", "Location", "Hygiene standards", "Marketing"],
    commonChallenges: ["Food regulations", "High operating costs", "Staff management"],
    marketTrends: ["Health-conscious options", "Delivery-first model", "Fusion cuisine"]
  },
  "tech": {
    avgStartupCost: 200000,
    successRate: 0.45,
    paybackPeriod: 18,
    popularBusinessModels: ["SaaS", "Mobile apps", "Web development services", "Digital marketing"],
    keySuccessFactors: ["Technical expertise", "Market validation", "User experience"],
    commonChallenges: ["Technical debt", "Customer acquisition", "Competition"],
    marketTrends: ["AI integration", "No-code solutions", "Fintech expansion"]
  },
  "saas": {
    avgStartupCost: 400000,
    successRate: 0.40,
    paybackPeriod: 24,
    popularBusinessModels: ["Subscription model", "Freemium", "Enterprise sales"],
    keySuccessFactors: ["Product-market fit", "Customer retention", "Scalable architecture"],
    commonChallenges: ["Customer acquisition cost", "Churn rate", "Technical scaling"],
    marketTrends: ["AI-powered features", "Industry-specific solutions", "API-first approach"]
  },
  "service": {
    avgStartupCost: 150000,
    successRate: 0.70,
    paybackPeriod: 6,
    popularBusinessModels: ["Consulting", "Freelancing", "Agency model", "Training services"],
    keySuccessFactors: ["Expertise", "Network", "Reputation", "Client relationships"],
    commonChallenges: ["Time management", "Scaling without losing quality", "Pricing"],
    marketTrends: ["Digital transformation consulting", "Remote services", "Specialization"]
  },
  "education": {
    avgStartupCost: 250000,
    successRate: 0.60,
    paybackPeriod: 10,
    popularBusinessModels: ["Online courses", "Tutoring services", "EdTech platform", "Skill-based training"],
    keySuccessFactors: ["Quality content", "Student outcomes", "Technology platform"],
    commonChallenges: ["Content development", "Student engagement", "Certification"],
    marketTrends: ["Personalized learning", "Micro-learning", "Professional certifications"]
  },
  "healthcare": {
    avgStartupCost: 800000,
    successRate: 0.50,
    paybackPeriod: 20,
    popularBusinessModels: ["Telemedicine", "Health tech", "Wellness services", "Medical equipment"],
    keySuccessFactors: ["Regulatory compliance", "Medical expertise", "Trust building"],
    commonChallenges: ["Regulatory hurdles", "High initial investment", "Professional credibility"],
    marketTrends: ["Digital health", "Preventive care", "Home healthcare"]
  },
  "fintech": {
    avgStartupCost: 600000,
    successRate: 0.35,
    paybackPeriod: 30,
    popularBusinessModels: ["Mobile banking", "Payment solutions", "Lending platform", "Investment app"],
    keySuccessFactors: ["Regulatory approval", "Security", "User trust", "Partnerships"],
    commonChallenges: ["Regulatory compliance", "Security threats", "Customer acquisition"],
    marketTrends: ["Digital wallets", "Blockchain integration", "Micro-finance"]
  }
};

export const pakistanBusinessEnvironment = {
  easeOfDoingBusiness: 6.5, // out of 10
  averageSetupTime: "15-30 days",
  popularPaymentMethods: ["JazzCash", "EasyPaisa", "Bank transfers", "COD"],
  socialMediaPenetration: {
    facebook: 0.85,
    instagram: 0.65,
    whatsapp: 0.95,
    tiktok: 0.60
  },
  ecommerceGrowth: 0.45, // 45% year over year
  internetPenetration: 0.54,
  mobileFirst: true
};

export function getIndustryInsights(industry: string) {
  const normalizedIndustry = industry.toLowerCase();
  
  // Find best match from our data
  const matchedIndustry = Object.keys(pakistaniMarketData).find(key => 
    normalizedIndustry.includes(key) || key.includes(normalizedIndustry)
  );
  
  return matchedIndustry ? pakistaniMarketData[matchedIndustry] : pakistaniMarketData["service"];
}

export function calculateOpportunityScore(
  industry: string,
  budget: number,
  experience: number,
  location: string
): number {
  const insights = getIndustryInsights(industry);
  let score = 5; // Base score
  
  // Budget alignment
  if (budget >= insights.avgStartupCost) score += 2;
  else if (budget >= insights.avgStartupCost * 0.7) score += 1;
  else score -= 1;
  
  // Experience factor
  if (experience >= 3) score += 2;
  else if (experience >= 1) score += 1;
  
  // Location factor (major cities have more opportunities)
  const majorCities = ['karachi', 'lahore', 'islamabad', 'rawalpindi', 'faisalabad'];
  if (majorCities.some(city => location.toLowerCase().includes(city))) {
    score += 1;
  }
  
  // Industry success rate
  score += insights.successRate * 2;
  
  return Math.min(10, Math.max(1, Math.round(score)));
}