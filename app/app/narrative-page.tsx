'use client';

import React, { useState } from 'react';
import { 
  BookOpen, Play, ArrowRight, Star, Clock, Users, 
  Flame, Heart, Car, Mountain, Zap, Wrench,
  Target, Brain, MessageSquare, Lightbulb
} from 'lucide-react';
import NarrativeScenarioPlayer from '@/components/NarrativeScenarioPlayer';
import { NarrativeScenario, ScenarioOutcome, narrativeEngine } from '@/lib/narrative-scenario-engine';

export default function NarrativeHomePage() {
  const [selectedScenario, setSelectedScenario] = useState<NarrativeScenario | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<any>(null);

  const scenarioTypes = [
    {
      id: 'structure_fire',
      title: 'Structure Fire',
      icon: Flame,
      description: 'Navigate the complex decisions of a house fire with potential victims',
      color: 'from-red-500 to-orange-500',
      sample: 'The radio crackles: "Engine 7, structure fire, 1247 Oak Street..." As you round the corner, orange light dances against neighboring houses...'
    },
    {
      id: 'medical_emergency', 
      title: 'Medical Emergency',
      icon: Heart,
      description: 'Make critical medical decisions under pressure in life-or-death situations',
      color: 'from-blue-500 to-cyan-500',
      sample: 'A frantic voice on the phone: "Please hurry, he\'s not breathing!" You arrive to find a family in crisis...'
    },
    {
      id: 'vehicle_accident',
      title: 'Vehicle Rescue',
      icon: Car,
      description: 'Complex multi-vehicle accident with entrapment and multiple patients',
      color: 'from-yellow-500 to-orange-500',
      sample: 'The twisted metal tells a story of impact and terror. Steam rises from the engine as you assess the scene...'
    },
    {
      id: 'wildfire',
      title: 'Wildfire Response',
      icon: Mountain,
      description: 'Battle nature\'s fury while protecting homes and evacuating residents',
      color: 'from-green-500 to-yellow-500',
      sample: 'Smoke fills the horizon as the wildfire crests the ridge. Homes below are directly in the path...'
    },
    {
      id: 'hazmat',
      title: 'Hazmat Incident',
      icon: Zap,
      description: 'Chemical spill with unknown substances and potential contamination',
      color: 'from-purple-500 to-pink-500',
      sample: 'The acrid smell hits you immediately. Workers are evacuating the plant, some showing signs of exposure...'
    },
    {
      id: 'technical_rescue',
      title: 'Technical Rescue',
      icon: Wrench,
      description: 'High-angle rescue with equipment failure and weather complications',
      color: 'from-gray-500 to-blue-500',
      sample: 'The climber hangs motionless 200 feet up the cliff face. His partner shouts down: "His rope is damaged!"'
    }
  ];

  const difficultyLevels = [
    {
      id: 'trainee',
      title: 'Trainee',
      description: 'Basic scenarios with clear guidance and learning focus',
      icon: '📚',
      color: 'border-green-300 bg-green-50'
    },
    {
      id: 'intermediate', 
      title: 'Intermediate',
      description: 'Moderate complexity with some ambiguous situations',
      icon: '🎯',
      color: 'border-blue-300 bg-blue-50'
    },
    {
      id: 'advanced',
      title: 'Advanced',
      description: 'Complex multi-faceted scenarios with difficult decisions',
      icon: '⚡',
      color: 'border-orange-300 bg-orange-50'
    },
    {
      id: 'expert',
      title: 'Expert',
      description: 'Highly complex scenarios with multiple competing priorities',
      icon: '🔥',
      color: 'border-red-300 bg-red-50'
    }
  ];

  const [selectedType, setSelectedType] = useState<string>('structure_fire');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('intermediate');

  const generateScenario = async () => {
    setIsGenerating(true);
    
    try {
      const scenario = await narrativeEngine.generateNarrativeScenario(
        selectedType as any,
        selectedDifficulty as any
      );
      
      setSelectedScenario(scenario);
      setIsPlaying(true);
    } catch (error) {
      console.error('Error generating scenario:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleScenarioComplete = (outcome: ScenarioOutcome, decisionPath: any[]) => {
    setResults({ outcome, decisionPath });
    setIsPlaying(false);
    setSelectedScenario(null);
  };

  const handleBackToHome = () => {
    setIsPlaying(false);
    setSelectedScenario(null);
    setResults(null);
  };

  if (isPlaying && selectedScenario) {
    return (
      <NarrativeScenarioPlayer 
        scenario={selectedScenario}
        onComplete={handleScenarioComplete}
      />
    );
  }

  if (results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={handleBackToHome}
            className="mb-6 flex items-center space-x-2 text-blue-600 hover:text-blue-800"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span>Start New Scenario</span>
          </button>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-center mb-8">Scenario Complete!</h1>
            <div className="text-center">
              <p className="text-lg text-gray-600 mb-4">
                Your story-driven experience has concluded with valuable learning insights.
              </p>
              <p className="text-sm text-gray-500">
                Check the detailed reflection above for personalized feedback.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-500 rounded-full mb-6">
            <BookOpen className="w-10 h-10" />
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Interactive Fire/EMS Stories
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience emergency response through immersive, narrative-driven scenarios. 
            Make decisions that matter, see consequences unfold, and learn through realistic storytelling.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="font-semibold mb-2">Story-Driven</h3>
            <p className="text-sm text-gray-400">Rich narratives that put you in the scene</p>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <ArrowRight className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="font-semibold mb-2">Branching Paths</h3>
            <p className="text-sm text-gray-400">Your choices shape the story outcome</p>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Brain className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="font-semibold mb-2">Deep Learning</h3>
            <p className="text-sm text-gray-400">Reflect on decisions and their impacts</p>
          </div>
          <div className="text-center">
            <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Lightbulb className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="font-semibold mb-2">Real-World Based</h3>
            <p className="text-sm text-gray-400">Scenarios based on actual incidents</p>
          </div>
        </div>

        {/* Scenario Type Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Choose Your Story Type</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarioTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
                  selectedType === type.id ? 'border-blue-400 bg-blue-900/30' : 'border-transparent hover:border-white/30'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${type.color} mr-4`}>
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{type.title}</h3>
                </div>
                <p className="text-gray-300 mb-4 text-sm">{type.description}</p>
                <div className="bg-black/30 rounded-lg p-3">
                  <p className="text-xs text-gray-400 italic">"{type.sample}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Select Difficulty</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {difficultyLevels.map((level) => (
              <div
                key={level.id}
                onClick={() => setSelectedDifficulty(level.id)}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
                  selectedDifficulty === level.id ? 'border-blue-400 bg-blue-900/30' : 'border-transparent hover:border-white/30'
                }`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{level.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{level.title}</h3>
                  <p className="text-sm text-gray-300">{level.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={generateScenario}
            disabled={isGenerating}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed text-xl"
          >
            {isGenerating ? (
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                <span>Creating Your Story...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Play className="w-6 h-6" />
                <span>Begin Interactive Scenario</span>
              </div>
            )}
          </button>
          
          <p className="text-sm text-gray-400 mt-4">
            Your personalized emergency response story awaits
          </p>
        </div>

        {/* What Makes This Different */}
        <div className="mt-16 bg-white/5 backdrop-blur-sm rounded-xl p-8">
          <h2 className="text-2xl font-bold text-center mb-8">Why Story-Based Training?</h2>
          <div className="grid md:grid-cols-2 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-red-400">❌ Traditional Quiz Format</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>"What is your first priority? A) B) C) D)"</li>
                <li>Right vs wrong answers</li>
                <li>Disconnected from reality</li>
                <li>No emotional engagement</li>
                <li>Limited learning depth</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-green-400">✅ Interactive Story Format</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Rich narrative puts you in the scene</li>
                <li>Multiple valid approaches</li>
                <li>Realistic decision-making process</li>
                <li>Emotional connection to outcomes</li>
                <li>Deep reflection and learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
