'use client';

import React, { useState, useEffect } from 'react';
import { 
  NarrativeScenario, 
  ScenarioMoment, 
  ScenarioOutcome, 
  NarrativeChoice,
  narrativeEngine 
} from '@/lib/narrative-scenario-engine';
import { 
  Clock, MapPin, Thermometer, Wind, Eye, Ear, 
  MessageCircle, User, ChevronRight, Star, Target, BookOpen, RefreshCw 
} from 'lucide-react';

interface NarrativePlayerProps {
  scenario: NarrativeScenario;
  onComplete: (outcome: ScenarioOutcome, decisionPath: any[]) => void;
}

export default function NarrativeScenarioPlayer({ scenario, onComplete }: NarrativePlayerProps) {
  const [currentMoment, setCurrentMoment] = useState<ScenarioMoment | null>(null);
  const [currentOutcome, setCurrentOutcome] = useState<ScenarioOutcome | null>(null);
  const [storyHistory, setStoryHistory] = useState<(ScenarioMoment | ScenarioOutcome)[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [decisionTimer, setDecisionTimer] = useState<number | null>(null);
  const [showingReflection, setShowingReflection] = useState(false);

  useEffect(() => {
    // Start with the first moment
    if (scenario.moments.length > 0) {
      setCurrentMoment(scenario.moments[0]);
      setStoryHistory([scenario.moments[0]]);
    }
  }, [scenario]);

  const handleChoice = async (choice: NarrativeChoice) => {
    if (!currentMoment) return;

    // Add some dramatic pause for immersion
    setDecisionTimer(3);
    
    const countdown = setInterval(() => {
      setDecisionTimer(prev => {
        if (prev === null || prev <= 1) {
          clearInterval(countdown);
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    // Wait for countdown
    setTimeout(async () => {
      const nextElement = narrativeEngine.makeChoice(currentMoment.id, choice);
      
      if ('reflection' in nextElement) {
        // It's an outcome
        setCurrentOutcome(nextElement as ScenarioOutcome);
        setCurrentMoment(null);
        setStoryHistory(prev => [...prev, nextElement]);
        setIsComplete(true);
        
        setTimeout(() => {
          setShowingReflection(true);
        }, 2000);
        
        setTimeout(() => {
          onComplete(nextElement as ScenarioOutcome, narrativeEngine.getDecisionHistory());
        }, 8000);
      } else {
        // It's the next moment
        setCurrentMoment(nextElement as ScenarioMoment);
        setStoryHistory(prev => [...prev, nextElement]);
      }
    }, 3000);
  };

  const getChoiceIcon = (personality: NarrativeChoice['personality']) => {
    switch (personality) {
      case 'cautious': return '🛡️';
      case 'aggressive': return '⚡';
      case 'methodical': return '🎯';
      case 'intuitive': return '💭';
      default: return '🤔';
    }
  };

  const getChoiceColor = (personality: NarrativeChoice['personality']) => {
    switch (personality) {
      case 'cautious': return 'border-blue-300 hover:bg-blue-50';
      case 'aggressive': return 'border-red-300 hover:bg-red-50';
      case 'methodical': return 'border-green-300 hover:bg-green-50';
      case 'intuitive': return 'border-purple-300 hover:bg-purple-50';
      default: return 'border-gray-300 hover:bg-gray-50';
    }
  };

  if (showingReflection && currentOutcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                currentOutcome.endingType === 'successful' ? 'bg-green-100' :
                currentOutcome.endingType === 'heroic' ? 'bg-yellow-100' :
                currentOutcome.endingType === 'learning_opportunity' ? 'bg-blue-100' :
                'bg-orange-100'
              }`}>
                <Star className={`w-10 h-10 ${
                  currentOutcome.endingType === 'successful' ? 'text-green-600' :
                  currentOutcome.endingType === 'heroic' ? 'text-yellow-600' :
                  currentOutcome.endingType === 'learning_opportunity' ? 'text-blue-600' :
                  'text-orange-600'
                }`} />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentOutcome.title}</h1>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                currentOutcome.endingType === 'successful' ? 'bg-green-100 text-green-800' :
                currentOutcome.endingType === 'heroic' ? 'bg-yellow-100 text-yellow-800' :
                currentOutcome.endingType === 'learning_opportunity' ? 'bg-blue-100 text-blue-800' :
                'bg-orange-100 text-orange-800'
              }`}>
                {currentOutcome.endingType.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {currentOutcome.narrative}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  What Went Well
                </h3>
                <ul className="space-y-2">
                  {currentOutcome.reflection.positives.map((positive, index) => (
                    <li key={index} className="text-green-800 flex items-start">
                      <span className="text-green-500 mr-2">•</span>
                      {positive}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Growth Opportunities
                </h3>
                <ul className="space-y-2">
                  {currentOutcome.reflection.areasForImprovement.map((area, index) => (
                    <li key={index} className="text-blue-800 flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-yellow-900 mb-3">Key Learning</h3>
              <p className="text-yellow-800 text-lg italic">
                "{currentOutcome.reflection.keyLearning}"
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Real-World Connection</h3>
              <p className="text-gray-700">
                {currentOutcome.reflection.realWorldConnection}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="max-w-6xl mx-auto p-6">
        {/* Scenario Header */}
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{scenario.title}</h1>
              <div className="flex items-center space-x-6 text-blue-200">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{scenario.setting.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{scenario.setting.timeOfDay}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Thermometer className="w-4 h-4" />
                  <span className="text-sm">{scenario.setting.weather}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-200">Difficulty</div>
              <div className="text-xl font-bold capitalize">{scenario.difficulty}</div>
            </div>
          </div>

          {/* Initial Setup - Only show at the beginning */}
          {storyHistory.length === 1 && (
            <div className="space-y-4">
              <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4">
                <h3 className="font-semibold text-red-200 mb-2">📻 Dispatch</h3>
                <p className="text-red-100">{scenario.initialSetup.dispatchInfo}</p>
              </div>
              
              <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                <h3 className="font-semibold text-blue-200 mb-2">👁️ On Arrival</h3>
                <p className="text-blue-100">{scenario.initialSetup.arrivalScene}</p>
              </div>

              {scenario.initialSetup.initialThoughts && (
                <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-200 mb-2">💭 Your Thoughts</h3>
                  <p className="text-purple-100 italic">{scenario.initialSetup.initialThoughts}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Current Story Moment */}
        {currentMoment && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Story Content */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">{currentMoment.title}</h2>
                
                {/* Narrative */}
                <div className="prose prose-invert max-w-none mb-8">
                  <p className="text-lg leading-relaxed text-gray-100">
                    {currentMoment.narrative}
                  </p>
                </div>

                {/* Character Dialogue */}
                {currentMoment.characterDialogue && (
                  <div className={`border-l-4 pl-6 py-4 mb-8 ${
                    currentMoment.characterDialogue.tone === 'urgent' ? 'border-red-400 bg-red-900/20' :
                    currentMoment.characterDialogue.tone === 'panicked' ? 'border-orange-400 bg-orange-900/20' :
                    currentMoment.characterDialogue.tone === 'calm' ? 'border-blue-400 bg-blue-900/20' :
                    'border-gray-400 bg-gray-900/20'
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                      <MessageCircle className="w-5 h-5" />
                      <span className="font-semibold">{currentMoment.characterDialogue.speaker}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        currentMoment.characterDialogue.tone === 'urgent' ? 'bg-red-600' :
                        currentMoment.characterDialogue.tone === 'panicked' ? 'bg-orange-600' :
                        currentMoment.characterDialogue.tone === 'calm' ? 'bg-blue-600' :
                        'bg-gray-600'
                      }`}>
                        {currentMoment.characterDialogue.tone}
                      </span>
                    </div>
                    <p className="text-white italic">
                      "{currentMoment.characterDialogue.message}"
                    </p>
                  </div>
                )}

                {/* Decision Timer */}
                {decisionTimer && (
                  <div className="text-center mb-8">
                    <div className="text-4xl font-mono mb-2">{decisionTimer}</div>
                    <p className="text-blue-200">Processing your decision...</p>
                  </div>
                )}

                {/* Choices */}
                {!decisionTimer && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold mb-4">What do you do?</h3>
                    {currentMoment.choices.map((choice) => (
                      <div
                        key={choice.id}
                        onClick={() => handleChoice(choice)}
                        className={`bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg p-6 cursor-pointer transition-all duration-200 hover:scale-[1.02] ${getChoiceColor(choice.personality)}`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className="text-2xl">{getChoiceIcon(choice.personality)}</div>
                          <div className="flex-1">
                            <p className="text-lg font-medium mb-2">{choice.text}</p>
                            {choice.description && (
                              <p className="text-sm text-gray-300 mb-2">{choice.description}</p>
                            )}
                            {choice.consequenceHint && (
                              <p className="text-xs text-blue-300 italic">💡 {choice.consequenceHint}</p>
                            )}
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Environmental Details Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Time Context */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Time Context
                </h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-300">Elapsed:</span>
                    <span className="ml-2 font-medium">{currentMoment.timeContext.elapsed}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-300">Pressure:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
                      currentMoment.timeContext.pressure === 'critical' ? 'bg-red-600' :
                      currentMoment.timeContext.pressure === 'high' ? 'bg-orange-600' :
                      currentMoment.timeContext.pressure === 'medium' ? 'bg-yellow-600' :
                      'bg-green-600'
                    }`}>
                      {currentMoment.timeContext.pressure.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Environmental Details */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4">Environmental Awareness</h3>
                
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="flex items-center mb-2">
                      <Eye className="w-4 h-4 mr-2" />
                      <span className="font-medium">What You See</span>
                    </div>
                    <ul className="space-y-1 text-gray-300">
                      {currentMoment.environmentalDetails.sights.map((sight, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          {sight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center mb-2">
                      <Ear className="w-4 h-4 mr-2" />
                      <span className="font-medium">What You Hear</span>
                    </div>
                    <ul className="space-y-1 text-gray-300">
                      {currentMoment.environmentalDetails.sounds.map((sound, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-400 mr-2">•</span>
                          {sound}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {currentMoment.environmentalDetails.smells && (
                    <div>
                      <div className="flex items-center mb-2">
                        <Wind className="w-4 h-4 mr-2" />
                        <span className="font-medium">What You Smell</span>
                      </div>
                      <ul className="space-y-1 text-gray-300">
                        {currentMoment.environmentalDetails.smells.map((smell, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-yellow-400 mr-2">•</span>
                            {smell}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Characters Present */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  People Present
                </h3>
                <div className="space-y-3">
                  {scenario.characters.map((character) => (
                    <div key={character.id} className="bg-white/5 rounded-lg p-3">
                      <div className="font-medium">{character.name}</div>
                      <div className="text-xs text-gray-400 mb-1 capitalize">{character.role.replace('_', ' ')}</div>
                      <div className="text-sm text-gray-300">{character.personality}</div>
                      {character.relevantInfo && (
                        <div className="text-xs text-blue-300 mt-1">💡 {character.relevantInfo}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
