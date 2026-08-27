import { SimilarProblemReference, Problem } from '../types';
import { PROBLEMS_DATA } from '../data/problems';

export interface MemoryGraphNode {
  id: string;
  label: string;
  type: 'CURRENT_PROBLEM' | 'SIMILAR_PROBLEM' | 'FAILED_ATTEMPT' | 'PILOT_COMPLETED' | 'ABANDONED_HERITAGE' | 'LESSON';
  status?: string;
  details?: string;
  similarityScore?: number;
  reusableAssets?: string[];
  lessons?: string[];
}

export interface MemoryGraphEdge {
  from: string;
  to: string;
  label: string;
  relationship: 'SIMILAR_TO' | 'RESULTED_IN' | 'OFFERS_LESSON' | 'PROVIDES_ASSET';
}

export interface SolutionMemoryGraphData {
  nodes: MemoryGraphNode[];
  edges: MemoryGraphEdge[];
  synthesis: {
    title: string;
    keyFailureModes: string[];
    aiRecommendations: string[];
    reusableAssetsSummary: { name: string; type: string; source: string }[];
  };
}

export function buildSolutionMemoryGraph(problem: Problem): SolutionMemoryGraphData {
  const nodes: MemoryGraphNode[] = [];
  const edges: MemoryGraphEdge[] = [];

  // Root node: Current Problem
  const rootId = `node-root-${problem.id}`;
  nodes.push({
    id: rootId,
    label: problem.title,
    type: 'CURRENT_PROBLEM',
    details: `${problem.domain} • ${problem.location}`
  });

  // Similar problems / historical attempts
  const similarRefs = problem.similarProblems || [];

  if (similarRefs.length === 0) {
    // If no explicit similar problems, generate sensible contextual nodes
    const related = PROBLEMS_DATA.filter(p => p.id !== problem.id && p.domain === problem.domain);
    related.forEach((rel, idx) => {
      const simNodeId = `node-sim-${rel.id}`;
      nodes.push({
        id: simNodeId,
        label: rel.title,
        type: 'SIMILAR_PROBLEM',
        similarityScore: 75 - idx * 5,
        details: `${rel.location} • Status: ${rel.status}`
      });
      edges.push({
        from: rootId,
        to: simNodeId,
        label: `${75 - idx * 5}% Semantic Similarity`,
        relationship: 'SIMILAR_TO'
      });
    });
  } else {
    similarRefs.forEach((sim, idx) => {
      const simNodeId = `node-sim-${sim.id}`;
      const outcomeType = sim.status === 'FAILED' 
        ? 'FAILED_ATTEMPT' 
        : sim.status === 'PILOT_COMPLETED' 
          ? 'PILOT_COMPLETED' 
          : 'ABANDONED_HERITAGE';

      nodes.push({
        id: simNodeId,
        label: sim.targetProblemTitle,
        type: 'SIMILAR_PROBLEM',
        similarityScore: sim.similarityScore,
        details: `${sim.targetLocation} • Match: ${sim.matchReason}`,
        reusableAssets: sim.reusableAssets,
        lessons: sim.lessonsLearned
      });

      edges.push({
        from: rootId,
        to: simNodeId,
        label: `${sim.similarityScore}% Match`,
        relationship: 'SIMILAR_TO'
      });

      // Outcome child node
      const outcomeNodeId = `node-outcome-${sim.id}`;
      nodes.push({
        id: outcomeNodeId,
        label: sim.status === 'FAILED' 
          ? `Failed: ${sim.failureReason || 'Operational breakdown'}` 
          : sim.status === 'PILOT_COMPLETED' 
            ? 'Pilot Completed: High Community Validation' 
            : 'Abandoned (65% Completed) - Ready for Adoption',
        type: outcomeType,
        status: sim.status,
        details: sim.failureReason || 'Pilot milestone achieved',
        reusableAssets: sim.reusableAssets
      });

      edges.push({
        from: simNodeId,
        to: outcomeNodeId,
        label: sim.status === 'FAILED' ? 'Failed Due To' : sim.status === 'PILOT_COMPLETED' ? 'Validated Through' : 'Orphaned At',
        relationship: 'RESULTED_IN'
      });
    });
  }

  // AI Synthesis of Failure Modes and Recommendations
  const keyFailureModes = [
    'Fragile sensors & GSM modems corroded in high-humidity water tank environments or failed during grid power surges.',
    'High recurring maintenance costs caused Panchayats to abandon systems once student creators graduated.',
    'Local valve operators were bypassed during UI design; mobile apps were too complex compared to physical LED switches.'
  ];

  const aiRecommendations = [
    'Use IP68 submersible hydrostatic pressure transducers instead of ultrasonic dome sensors to eliminate condensation errors.',
    'Adopt ultra-low-power LoRaWAN or offline edge data logging with solar buffer to survive 4-6 hour daily grid power outages.',
    'Design a physical Tamil audio/LED status control box for the local Panchayat valve operator to ensure grassroots ownership.'
  ];

  const reusableAssetsSummary = [
    { name: '180-Day Groundwater & Tank Drawdown Dataset (CSV)', type: 'Telemetry Dataset', source: 'Kanchipuram Heritage Project 2024' },
    { name: 'KiCad Ultra-Low-Power LoRaWAN Solar Node PCB Schematics', type: 'Hardware Schematics', source: 'REC Hydro Lab' },
    { name: 'IP66 3D Printable Pole-Mount Enclosure CAD (.STL)', type: 'CAD Model', source: 'SRM Mechatronics Vault' }
  ];

  return {
    nodes,
    edges,
    synthesis: {
      title: `Solution Memory Analysis for ${problem.domain}`,
      keyFailureModes,
      aiRecommendations,
      reusableAssetsSummary
    }
  };
}
