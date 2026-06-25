export interface CTA {
  id: string;
  label: string;
  originalLabel: string;
  proposedLabel: string;
  stage: "awareness" | "consideration" | "decision" | "relationship";
  description: string;
  frictionLevel: "high" | "medium" | "low";
  priorityBefore: "equal" | "none";
  priorityAfter: "primary" | "secondary" | "contextual" | "hidden";
  targetUserPersona: string;
  conversionMultiplier: number;
}

export interface VisitorPersona {
  id: string;
  name: string;
  avatar: string;
  role: string;
  stage: "awareness" | "consideration" | "decision";
  awarenessLevel: string;
  motivation: string;
  primaryNeed: string;
  preferredContact: string;
}

export interface FunnelMetrics {
  traffic: number;
  currentConvRate: number; // percentage (e.g., 1.2)
  proposedConvRate: number; // percentage (e.g., 2.5)
  tuitionFee: number; // default €16,900
  enrollmentGoal: number; // e.g., 50
}

export interface OptimizationResponse {
  isFallback?: boolean;
  apiKeyWarning?: string | null;
  cognitiveLoadScoreBefore: number;
  cognitiveLoadScoreAfter: number;
  bounceRateEstimateBefore: number;
  bounceRateEstimateAfter: number;
  keyFrictionAnalysis: string[];
  prioritizedStrategy: {
    primary: {
      label: string;
      actionCopy: string;
      targetAudience: string;
      justification: string;
    };
    secondary: {
      label: string;
      actionCopy: string;
      targetAudience: string;
      justification: string;
    };
    contextualFloating: {
      label: string;
      actionCopy: string;
      targetAudience: string;
      justification: string;
    };
  };
  copywritingMakeovers: {
    original: string;
    makeover: string;
    why: string;
  }[];
  persuasiveValuePointers: string[];
}
