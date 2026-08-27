import { create } from 'zustand';
import { Problem, ProblemDNA, InterviewMessage } from '../types';
import { PROBLEMS_DATA } from '../data/problems';
import { ExtractedEntities, analyzeProblemDescription } from '../lib/problem-dna';
import { askAIInterviewAgent } from '../lib/llm-service';

interface ProblemState {
  problems: Problem[];
  selectedProblem: Problem | null;
  
  // Interview state
  interviewMessages: InterviewMessage[];
  interviewAnswers: Record<string, string>;
  liveEntities: ExtractedEntities;
  isAiThinking: boolean;
  
  // Filter state
  selectedDomain: string;
  searchQuery: string;
  selectedSeverity: string;

  // Actions
  setSelectedProblem: (problem: Problem | null) => void;
  setSelectedProblemById: (id: string) => void;
  sendInterviewMessage: (content: string, fieldTarget?: string) => Promise<void>;
  resetInterview: () => void;
  generateDnaFromCurrentInterview: () => Problem;
  setDomainFilter: (domain: string) => void;
  setSearchQuery: (query: string) => void;
  setSeverityFilter: (severity: string) => void;
  addNewProblem: (problem: Problem) => void;
}

const INITIAL_PROMPT = "Every summer our village faces a serious water shortage. People have to travel long distances to collect water. The overhead tank supply is erratic, borewells are drying up, and we have no visibility on when water will arrive.";

const INITIAL_ENTITIES = analyzeProblemDescription(INITIAL_PROMPT);

const INITIAL_MESSAGES: InterviewMessage[] = [
  {
    id: 'msg-ai-intro',
    sender: 'ai',
    content: "Vanakkam! I am your AI Problem-to-Impact Intelligence Assistant. Tell me about the societal challenge in your village, campus, or town in simple words. I will analyze the root causes and generate a structured Problem DNA.",
    timestamp: 'Just now'
  },
  {
    id: 'msg-user-1',
    sender: 'user',
    content: INITIAL_PROMPT,
    timestamp: 'Just now'
  },
  {
    id: 'msg-ai-1',
    sender: 'ai',
    content: "I have identified key signals regarding drinking water scarcity and unmonitored distribution. To build a robust Problem DNA, approximately how many people or households in your hamlet clusters are affected?",
    timestamp: 'Just now',
    fieldTarget: 'affected_population',
    suggestedChips: [
      'About 2,400 people across 4 hamlets (520 households)',
      'Under 500 people in 1 village',
      'Over 6,000 residents across 8 hamlets'
    ]
  }
];

export const useProblemStore = create<ProblemState>((set, get) => ({
  problems: PROBLEMS_DATA,
  selectedProblem: PROBLEMS_DATA[0],
  
  interviewMessages: INITIAL_MESSAGES,
  interviewAnswers: {},
  liveEntities: INITIAL_ENTITIES,
  isAiThinking: false,

  selectedDomain: 'ALL',
  searchQuery: '',
  selectedSeverity: 'ALL',

  setSelectedProblem: (problem) => set({ selectedProblem: problem }),

  setSelectedProblemById: (id) => {
    const found = get().problems.find(p => p.id === id) || null;
    set({ selectedProblem: found });
  },

  sendInterviewMessage: async (content: string, fieldTarget?: string) => {
    const { interviewMessages, interviewAnswers, liveEntities } = get();

    const newAnswers = { ...interviewAnswers };
    if (fieldTarget) {
      newAnswers[fieldTarget] = content;
    } else {
      // Heuristic auto-assign
      if (content.includes('2,400') || content.includes('people') || content.includes('household')) {
        newAnswers['affected_population'] = content;
      } else if (content.includes('summer') || content.includes('year-round')) {
        newAnswers['seasonality'] = content;
      } else if (content.includes('tank') || content.includes('borewell')) {
        newAnswers['existing_infra'] = content;
      } else if (content.includes('sensor') || content.includes('attempt') || content.includes('student')) {
        newAnswers['previous_attempts'] = content;
      } else if (content.includes('power') || content.includes('2g') || content.includes('cut')) {
        newAnswers['connectivity_power'] = content;
      }
    }

    const updatedEntities = analyzeProblemDescription(content, newAnswers);

    const userMsg: InterviewMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      content,
      timestamp: 'Just now'
    };

    set({
      interviewMessages: [...interviewMessages, userMsg],
      interviewAnswers: newAnswers,
      liveEntities: updatedEntities,
      isAiThinking: true
    });

    // Simulate conversational AI response
    setTimeout(async () => {
      const history = interviewMessages.map(m => ({
        role: (m.sender === 'ai' ? 'assistant' : 'user') as 'assistant' | 'user',
        content: m.content
      }));

      const aiRes = await askAIInterviewAgent(content, history, newAnswers);

      const aiMsg: InterviewMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        content: aiRes.message,
        timestamp: 'Just now',
        suggestedChips: aiRes.suggestedChips,
        fieldTarget: fieldTarget || Object.keys(newAnswers).length === 1 ? 'seasonality' : 'existing_infra'
      };

      set({
        interviewMessages: [...get().interviewMessages, aiMsg],
        liveEntities: aiRes.extractedEntities || updatedEntities,
        isAiThinking: false
      });
    }, 600);
  },

  resetInterview: () => {
    set({
      interviewMessages: INITIAL_MESSAGES,
      interviewAnswers: {},
      liveEntities: INITIAL_ENTITIES,
      isAiThinking: false
    });
  },

  generateDnaFromCurrentInterview: () => {
    const { liveEntities, problems } = get();
    
    const newProblemId = `prob-live-${Date.now()}`;
    const newDNA: ProblemDNA = {
      id: `dna-${newProblemId}`,
      problemId: newProblemId,
      issueSummary: liveEntities.issueSummary,
      coreDomain: liveEntities.domain,
      location: liveEntities.location,
      affectedPopulation: liveEntities.affectedCount,
      severity: liveEntities.severity,
      urgency: liveEntities.urgency,
      stakeholders: liveEntities.stakeholders,
      rootCauseHypotheses: [
        'Seasonal groundwater aquifer depletion during summer months',
        'Uncoordinated pump operations resulting in 28% pipeline pressure loss',
        'Lack of real-time overhead tank level telemetry'
      ],
      existingAttempts: [
        'Previous manual tanker delivery (expensive and irregular)',
        'Ultrasonic GSM sensor attempt in 2024 (failed due to power cuts)'
      ],
      constraints: liveEntities.constraints,
      requiredCapabilities: liveEntities.requiredCapabilities,
      potentialImpact: `Protect ${liveEntities.affectedCount} residents, reducing collection wait times by 4 hours daily.`,
      rootCauseConfidence: liveEntities.rootCauseConfidence,
      completenessScore: liveEntities.completenessScore,
      missingFields: liveEntities.missingFields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const newProblem: Problem = {
      id: newProblemId,
      title: liveEntities.issueSummary,
      rawDescription: INITIAL_PROMPT,
      domain: liveEntities.domain,
      location: liveEntities.location,
      district: 'Kanchipuram',
      state: 'Tamil Nadu',
      affectedCount: liveEntities.affectedCount,
      severity: liveEntities.severity,
      urgency: liveEntities.urgency,
      status: 'DNA_GENERATED',
      completenessScore: liveEntities.completenessScore,
      authorId: 'user-priya-raman',
      authorName: 'Priya Raman',
      authorRole: 'Panchayat Representative',
      createdAt: new Date().toISOString(),
      problemDNA: newDNA,
      similarProblems: PROBLEMS_DATA[0].similarProblems
    };

    set({
      problems: [newProblem, ...problems],
      selectedProblem: newProblem
    });

    return newProblem;
  },

  setDomainFilter: (domain) => set({ selectedDomain: domain }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSeverityFilter: (severity) => set({ selectedSeverity: severity }),
  addNewProblem: (problem) => set({ problems: [problem, ...get().problems] })
}));
