// Types for the business recommendation system
export type InputData = {
  name: string;
  industry: string;
  experienceYears: number;
  budgetPKR: number;
  goal: string;
  targetAudience: string;
  location: string;
};

export type Recommendation = {
  title: string;
  summary: string;
  mvp: string[];
  revenueStreams: string[];
  marketingChannels: string[];
  estimatedCostPKR: number;
  timelineWeeks: number;
  risks: string[];
  nextSteps: string[];
  reasoning: string;
  competitorAnalysis?: CompetitorAnalysis;
  marketIntelligence?: MarketIntelligence;
  financialProjections?: FinancialProjections;
  swotAnalysis?: SWOTAnalysis;
};

export type CompetitorAnalysis = {
  mainCompetitors: string[];
  marketGap: string[];
  competitiveAdvantages: string[];
  threatLevel: 'Low' | 'Medium' | 'High';
};

export type MarketIntelligence = {
  marketSize: string;
  growthTrend: 'Growing' | 'Stable' | 'Declining';
  seasonality: string[];
  targetMarketInsights: string[];
  opportunityScore: number; // 1-10
};

export type FinancialProjections = {
  monthlyProjections: {
    month: number;
    revenue: number;
    expenses: number;
    profit: number;
  }[];
  breakEvenMonth: number;
  roiProjection: number;
  fundingNeeds: number;
};

export type SWOTAnalysis = {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
};

export type IndustryData = {
  [key: string]: {
    avgStartupCost: number;
    successRate: number;
    paybackPeriod: number;
    popularBusinessModels: string[];
    keySuccessFactors: string[];
    commonChallenges: string[];
    marketTrends: string[];
  };
};