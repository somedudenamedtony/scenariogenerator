// import { HfInference } from '@huggingface/inference';

// const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export interface NarrativeChoice {
  id: string;
  text: string;
  description?: string; // Additional context about what this choice means
  personality?: 'cautious' | 'aggressive' | 'methodical' | 'intuitive'; // Influences future scenarios
  consequenceHint?: string; // Subtle hint about potential outcome
}

export interface ScenarioMoment {
  id: string;
  title: string;
  narrative: string; // Rich, immersive story text
  characterDialogue?: {
    speaker: string; // "Captain Rodriguez", "Victim", "Bystander"
    message: string;
    tone: 'urgent' | 'calm' | 'panicked' | 'authoritative' | 'questioning';
  };
  environmentalDetails: {
    sights: string[];
    sounds: string[];
    smells?: string[];
    tactile?: string[]; // What you feel - heat, vibration, etc.
  };
  timeContext: {
    elapsed: string; // "2 minutes into the call"
    pressure: 'low' | 'medium' | 'high' | 'critical'; // Time pressure level
  };
  choices: NarrativeChoice[];
  branchingPath?: string; // Which story branch this leads to
}

export interface ScenarioOutcome {
  id: string;
  title: string;
  narrative: string;
  reflection: {
    positives: string[];
    areasForImprovement: string[];
    keyLearning: string;
    realWorldConnection: string;
  };
  endingType: 'successful' | 'challenging' | 'learning_opportunity' | 'near_miss' | 'heroic';
  impactOnFuture: {
    reputation: number; // -10 to +10
    confidence: number;
    teamTrust: number;
    experience: string[]; // Tags that influence future scenarios
  };
}

export interface NarrativeScenario {
  id: string;
  title: string;
  type: 'structure_fire' | 'medical_emergency' | 'vehicle_accident' | 'wildfire' | 'hazmat' | 'technical_rescue';
  setting: {
    location: string;
    timeOfDay: 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night' | 'late_night';
    weather: string;
    specialCircumstances?: string[];
  };
  initialSetup: {
    dispatchInfo: string; // What dispatch tells you
    arrivalScene: string; // What you see when you arrive
    initialThoughts: string; // Internal monologue to set the tone
  };
  characters: {
    id: string;
    name: string;
    role: 'crew_member' | 'victim' | 'family' | 'bystander' | 'other_responder';
    personality: string;
    relevantInfo?: string;
  }[];
  moments: ScenarioMoment[];
  possibleOutcomes: ScenarioOutcome[];
  learningObjectives: string[];
  realWorldBasis: string;
  difficulty: 'trainee' | 'intermediate' | 'advanced' | 'expert';
}

export interface PlayerProfile {
  id: string;
  name: string;
  experienceLevel: 'rookie' | 'intermediate' | 'veteran';
  personalityTrends: {
    cautious: number;
    aggressive: number;
    methodical: number;
    intuitive: number;
  };
  completedScenarios: string[];
  currentReputation: number;
  preferredRole?: 'firefighter' | 'ems' | 'officer' | 'specialist';
}

export class NarrativeScenarioEngine {
  private playerProfile: PlayerProfile | null = null;
  private currentScenario: NarrativeScenario | null = null;
  private currentPath: string[] = [];
  private decisionHistory: { momentId: string; choice: NarrativeChoice; timestamp: Date }[] = [];

  constructor(playerProfile?: PlayerProfile) {
    this.playerProfile = playerProfile || null;
  }

  async generateNarrativeScenario(
    type: NarrativeScenario['type'],
    difficulty: NarrativeScenario['difficulty'],
    playerPreferences?: Partial<PlayerProfile>
  ): Promise<NarrativeScenario> {
    try {
      // For now, use fallback while we test the system
      console.log(`Generating narrative ${difficulty} ${type} scenario...`);
      const scenario = this.createFallbackNarrativeScenario(type, difficulty);
      this.currentScenario = scenario;
      
      return scenario;
    } catch (error) {
      console.error('Error generating narrative scenario:', error);
      return this.createFallbackNarrativeScenario(type, difficulty);
    }
  }

  private buildNarrativePrompt(
    type: NarrativeScenario['type'],
    difficulty: NarrativeScenario['difficulty'],
    playerPreferences?: Partial<PlayerProfile>
  ): string {
    const personalityContext = this.playerProfile ? 
      `Player tends toward ${this.getTopPersonalityTrait()} decisions and has ${this.playerProfile.experienceLevel} experience.` : 
      'First-time player.';

    return `Create an immersive, narrative-driven emergency response scenario that reads like an interactive story, NOT a quiz.

SCENARIO TYPE: ${type}
DIFFICULTY: ${difficulty}
PLAYER CONTEXT: ${personalityContext}

REQUIREMENTS:
1. Rich, immersive storytelling - make the reader feel like they're there
2. Natural conversation flow - no "A) B) C) D)" format
3. Branching narrative paths based on personality and decisions  
4. Environmental details that matter (sights, sounds, smells)
5. Character dialogue that feels realistic
6. Choices that feel organic to the situation
7. Multiple possible endings based on decision chain
8. Reflection and learning, not grading

STORY STRUCTURE:
- Opening: Dispatch call and arrival scene description
- 3-5 key decision moments with environmental immersion
- Character interactions that influence the story
- Multiple possible outcomes (not just right/wrong)
- Reflection on decisions and their consequences

Create a scenario that flows like this example:
"The radio crackles to life at 2:47 AM: 'Engine 12, structure fire, 445 Pine Street, caller reports people trapped.' 
As you round the corner, orange light dances against the neighboring houses. Captain Martinez looks at the building and mutters, 'This one's going to test us.'
The two-story Victorian is showing heavy fire from the first floor windows..."

Make it feel like the beginning of a gripping story, not a textbook exercise.

Generate the complete narrative scenario in JSON format.`;
  }

  private getTopPersonalityTrait(): string {
    if (!this.playerProfile) return 'balanced';
    
    const traits = this.playerProfile.personalityTrends;
    return Object.entries(traits).reduce((a, b) => 
      traits[a[0] as keyof typeof traits] > traits[b[0] as keyof typeof traits] ? a : b
    )[0];
  }

  private parseNarrativeResponse(response: string): NarrativeScenario {
    try {
      // Try to extract JSON from the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Error parsing narrative response:', error);
    }
    
    // Fallback if parsing fails
    return this.createFallbackNarrativeScenario('structure_fire', 'intermediate');
  }

  private createFallbackNarrativeScenario(
    type: NarrativeScenario['type'],
    difficulty: NarrativeScenario['difficulty']
  ): NarrativeScenario {
    return {
      id: `narrative_${type}_${Date.now()}`,
      title: 'Kitchen Fire with Family Drama',
      type,
      difficulty,
      setting: {
        location: '1247 Oak Street - Single-family ranch home',
        timeOfDay: 'evening',
        weather: 'Clear, 45°F, light wind from the west',
        specialCircumstances: ['Holiday cooking accident', 'Elderly residents', 'Limited street access']
      },
      initialSetup: {
        dispatchInfo: 'Engine 7, structure fire at 1247 Oak Street. Caller reports kitchen fire, everyone out of the building safely. Time out: 18:32.',
        arrivalScene: 'As you step off the truck, the smell of burning grease hits you immediately. A single-story ranch house sits before you, with light smoke visible from the front windows and a woman in her seventies standing on the lawn, gesturing frantically toward the house.',
        initialThoughts: 'This looks like a contained kitchen fire, but something about the woman\'s expression suggests there might be more to the story...'
      },
      characters: [
        {
          id: 'maria',
          name: 'Maria Santos',
          role: 'family',
          personality: 'Panicked but trying to stay strong',
          relevantInfo: 'Homeowner, was cooking when fire started'
        },
        {
          id: 'captain_chen',
          name: 'Captain Chen',
          role: 'crew_member', 
          personality: 'Experienced, methodical, good teacher',
          relevantInfo: '15 years experience, known for thorough size-ups'
        }
      ],
      moments: [
        {
          id: 'arrival_assessment',
          title: 'First Impressions',
          narrative: 'The evening air carries the acrid smell of burning cooking oil mixed with something else—maybe electrical? Maria Santos approaches you quickly, her hands shaking slightly. "Thank goodness you\'re here! It started in the kitchen, but I think... I think it might have spread." Behind her, you can see light smoke lazily drifting from what appears to be the kitchen window.',
          characterDialogue: {
            speaker: 'Maria Santos',
            message: 'Officer, my husband is supposed to be at his doctor\'s appointment, but his car is still in the driveway. I tried calling his name but got no answer. The smoke was getting thick when I ran out.',
            tone: 'panicked'
          },
          environmentalDetails: {
            sights: ['Light smoke from kitchen window', 'Husband\'s car in driveway', 'Woman in nightgown on lawn', 'Porch light illuminating smoke'],
            sounds: ['Faint crackling from inside', 'Woman\'s labored breathing', 'Engine idling behind you'],
            smells: ['Burning cooking oil', 'Electrical burning smell', 'Cold evening air']
          },
          timeContext: {
            elapsed: 'Just arrived on scene',
            pressure: 'medium'
          },
          choices: [
            {
              id: 'immediate_entry',
              text: 'Tell Captain Chen you\'re going in immediately to search for the husband',
              personality: 'aggressive',
              consequenceHint: 'Quick action, but without full assessment',
              description: 'Your instinct is to act fast when someone might be in danger'
            },
            {
              id: 'size_up_first',
              text: 'Suggest doing a quick 360-degree size-up while asking Maria more questions',
              personality: 'methodical',
              consequenceHint: 'Thorough approach, but takes time',
              description: 'Get the full picture before committing resources'
            },
            {
              id: 'split_approach',
              text: 'Have Captain Chen start the size-up while you calm Maria and get more information',
              personality: 'intuitive',
              consequenceHint: 'Balances urgency with information gathering',
              description: 'Trust your experience to handle multiple priorities'
            }
          ]
        }
      ],
      possibleOutcomes: [
        {
          id: 'successful_rescue',
          title: 'Lives Saved, Lesson Learned',
          narrative: 'You find Maria\'s husband unconscious in the back bedroom, overcome by smoke but still breathing. The quick medical attention you provided, combined with the systematic approach to the fire, results in a successful outcome. The kitchen damage is contained, and the family is reunited at the hospital.',
          reflection: {
            positives: ['Effective communication with family members', 'Good balance of urgency and safety', 'Successful victim rescue'],
            areasForImprovement: ['Could have established water supply faster', 'Consider pre-positioning medical equipment'],
            keyLearning: 'Sometimes the most important information comes from listening carefully to what civilians are really telling you.',
            realWorldConnection: 'This scenario reflects 40% of residential fires where initial reports don\'t tell the complete story.'
          },
          endingType: 'successful',
          impactOnFuture: {
            reputation: 8,
            confidence: 5,
            teamTrust: 6,
            experience: ['family_communication', 'smoke_rescue', 'kitchen_fires']
          }
        }
      ],
      learningObjectives: [
        'Practice reading between the lines of initial dispatch information',
        'Balance urgency with systematic approach',
        'Develop communication skills with distressed family members',
        'Recognize signs that suggest more complex situations'
      ],
      realWorldBasis: 'Based on a composite of residential kitchen fires where family members provide incomplete initial information due to stress and panic.',
    };
  }

  makeChoice(momentId: string, choice: NarrativeChoice): ScenarioMoment | ScenarioOutcome {
    if (!this.currentScenario) {
      throw new Error('No active scenario');
    }

    // Record the decision
    this.decisionHistory.push({
      momentId,
      choice,
      timestamp: new Date()
    });

    this.currentPath.push(choice.id);

    // Update player personality trends if player profile exists
    if (this.playerProfile && choice.personality) {
      this.playerProfile.personalityTrends[choice.personality] += 1;
    }

    // Determine next moment or outcome based on choice and story path
    return this.getNextStoryElement(choice);
  }

  private getNextStoryElement(choice: NarrativeChoice): ScenarioMoment | ScenarioOutcome {
    // This would contain the branching logic
    // For now, return a placeholder that would lead to different story branches
    
    // In a full implementation, this would:
    // 1. Analyze the current path of decisions
    // 2. Check what story branch this choice leads to
    // 3. Return either the next story moment or a final outcome
    // 4. Consider player personality trends to influence future choices

    return this.currentScenario!.possibleOutcomes[0]; // Placeholder
  }

  getPlayerImpact(): PlayerProfile['personalityTrends'] {
    return this.playerProfile?.personalityTrends || {
      cautious: 0,
      aggressive: 0, 
      methodical: 0,
      intuitive: 0
    };
  }

  getDecisionHistory() {
    return this.decisionHistory;
  }
}

export const narrativeEngine = new NarrativeScenarioEngine();
