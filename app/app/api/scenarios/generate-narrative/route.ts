import { NextRequest, NextResponse } from 'next/server';
import { narrativeEngine } from '@/lib/narrative-scenario-engine';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, difficulty, playerProfile } = body;

    if (!type || !difficulty) {
      return NextResponse.json({ 
        error: 'Missing required parameters: type and difficulty are required' 
      }, { status: 400 });
    }

    console.log(`Generating narrative ${difficulty} ${type} scenario...`);

    // Generate the narrative scenario
    const scenario = await narrativeEngine.generateNarrativeScenario(
      type,
      difficulty,
      playerProfile
    );

    console.log('Narrative scenario generated successfully:', scenario.title);

    return NextResponse.json({ 
      success: true, 
      scenario
    });
  } catch (error) {
    console.error('Error generating narrative scenario:', error);
    return NextResponse.json({ 
      error: 'Failed to generate narrative scenario. Please try again.' 
    }, { status: 500 });
  }
}
