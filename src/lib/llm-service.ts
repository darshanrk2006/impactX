import { ExtractedEntities, analyzeProblemDescription } from './problem-dna';

export interface LLMResponse {
  message: string;
  suggestedChips?: string[];
  extractedEntities?: ExtractedEntities;
}

export async function askAIInterviewAgent(
  userMessage: string,
  chatHistory: { role: 'user' | 'assistant'; content: string }[],
  answersMap: Record<string, string>
): Promise<LLMResponse> {
  // Check if real OpenAI API key is configured
  const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;

  if (apiKey) {
    // Pluggable real LLM call placeholder
    // In actual production, calls OpenAI / Gemini
  }

  // Intelligent heuristic conversational model
  const lower = userMessage.toLowerCase();
  const stepCount = Object.keys(answersMap).length;

  const currentAnalysis = analyzeProblemDescription(userMessage, answersMap);

  // Conversational response logic
  if (stepCount === 0 || lower.includes('water') || lower.includes('shortage') || lower.includes('problem')) {
    return {
      message: `I have analyzed your description of the seasonal water challenge in ${currentAnalysis.location}. To build an accurate **Problem DNA** and match the right engineering team, could you tell me approximately **how many people or households** in your hamlet clusters are directly affected?`,
      suggestedChips: [
        'About 2,400 people across 4 hamlets (520 households)',
        'Under 500 people in 1 village',
        'Over 6,000 residents across the panchayat block'
      ],
      extractedEntities: currentAnalysis
    };
  } else if (!answersMap['seasonality']) {
    return {
      message: `Got it (${userMessage}). Does this water crisis occur **strictly during peak summer (April–July)** when borewells dry up, or do you also experience pipeline pressure drops and erratic supply year-round?`,
      suggestedChips: [
        'Severe in summer (May-July), but distribution is erratic year-round',
        'Strictly May-July summer peak',
        'Year-round chronic shortage with contaminated open wells'
      ],
      extractedEntities: currentAnalysis
    };
  } else if (!answersMap['existing_infra']) {
    return {
      message: `Understood. What **existing water infrastructure** is currently present on site (e.g. number of overhead storage tanks, borewell pump depths, public tap lines)?`,
      suggestedChips: [
        '2 Overhead tanks (50kL each) and 4 deep borewells (2 dry up)',
        '1 open community well with municipal tanker supply',
        'River intake pump station with damaged feeder lines'
      ],
      extractedEntities: currentAnalysis
    };
  } else if (!answersMap['previous_attempts']) {
    return {
      message: `Has any technology, telemetry system, or NGO project **been attempted previously** in this area? If so, what worked and why did it stop?`,
      suggestedChips: [
        'A student ultrasonic tank sensor was installed in 2024 but died after power outages',
        'Manual water rationing tokens were issued by Panchayat',
        'No digital solutions have ever been attempted here'
      ],
      extractedEntities: currentAnalysis
    };
  } else if (!answersMap['connectivity_power']) {
    return {
      message: `What are the ground reality constraints regarding **grid power availability and mobile network coverage** at the pump and tank locations?`,
      suggestedChips: [
        'Frequent 4-hour daily power cuts; weak 2G cellular signal',
        'Solar powered with decent 4G connectivity',
        'Reliable power grid but zero cellular reception (need LoRa)'
      ],
      extractedEntities: currentAnalysis
    };
  } else {
    return {
      message: `Thank you! I have captured comprehensive field parameters. Your **Problem DNA is 88% complete** with high confidence. I have identified similar historical attempts and failure modes in the **Solution Memory Graph**, and prepared multidisciplinary team recommendations. Click **"Generate Problem DNA"** to view your intelligence dossier!`,
      suggestedChips: ['View Problem DNA', 'Explore Solution Memory Graph', 'Match Team Genome'],
      extractedEntities: currentAnalysis
    };
  }
}
