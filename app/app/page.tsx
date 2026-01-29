'use client';

import React, { useState } from 'react';
import { Flame, Heart, Car, Play, ArrowLeft, Wind, Zap } from 'lucide-react';
import EnhancedScenarioPlayer from '@/components/EnhancedScena  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">🔥 Smart Responder</h1>
            <div className="space-x-4">
              <a
                href="/narrative-page"
                className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300"
              >
                🎭 New Story Mode
              </a>
              <button className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-lg">
                📝 Classic Mode (Current)
              </button>
            </div>
          </div>
        </div>Player';
import { EnhancedScenario } from '@/lib/enhanced-scenario-generator';

export default function HomePage() {
  const [scenario, setScenario] = useState<EnhancedScenario | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [playingScenario, setPlayingScenario] = useState<EnhancedScenario | null>(null);
  const [scenarioResults, setScenarioResults] = useState<any>(null);

  const scenarioTypes = [
    { value: 'structure_fire', label: 'Structure Fire', icon: Flame, color: 'text-red-500' },
    { value: 'medical_emergency', label: 'Medical Emergency', icon: Heart, color: 'text-blue-500' },
    { value: 'vehicle_accident', label: 'Vehicle Accident', icon: Car, color: 'text-green-500' },
    { value: 'wildfire', label: 'Wildfire', icon: Wind, color: 'text-orange-500' },
    { value: 'hazmat', label: 'Hazmat Incident', icon: Zap, color: 'text-purple-500' },
  ];

  const difficultyLevels = [
    { value: 'rookie', label: 'Rookie', description: 'Basic scenarios, clear procedures' },
    { value: 'experienced', label: 'Experienced', description: 'Complex situations, multiple priorities' },
    { value: 'expert', label: 'Expert', description: 'Command-level decisions, resource constraints' },
  ];

  const generateScenario = async () => {
    if (!selectedType || !selectedDifficulty) {
      alert('Please select both scenario type and difficulty');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/scenarios/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: selectedType,
          difficulty: selectedDifficulty,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate scenario');
      }

      const data = await response.json();
      setScenario(data);
    } catch (error) {
      console.error('Error generating scenario:', error);
      alert('Failed to generate scenario. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const startScenarioPlay = () => {
    if (scenario) {
      setPlayingScenario(scenario);
    }
  };

  const handleScenarioComplete = (results: any) => {
    setScenarioResults(results);
    setPlayingScenario(null);
  };

  const resetToHome = () => {
    setScenario(null);
    setPlayingScenario(null);
    setScenarioResults(null);
    setSelectedType('');
    setSelectedDifficulty('');
  };

  // If playing scenario, show the dynamic player
  if (playingScenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50">
        <div className="p-4">
          <button
            onClick={() => setPlayingScenario(null)}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Scenario Overview
          </button>
        </div>
        <EnhancedScenarioPlayer 
          scenario={playingScenario} 
          onComplete={handleScenarioComplete}
        />
      </div>
    );
  }

  // If scenario results, show results screen
  if (scenarioResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🎯 Scenario Complete!
            </h1>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 mb-6">
            <h2 className="text-2xl font-bold mb-6">Performance Results</h2>
            
            {/* Performance Score */}
            <div className="text-center mb-8">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {scenarioResults.performanceScore}
              </div>
              <div className="text-xl text-gray-600">Overall Performance Score</div>
            </div>

            {/* Final Environment State */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-green-600">
                  {Math.round(scenarioResults.finalState.publicSafety * 100)}%
                </div>
                <div className="text-sm text-gray-600">Public Safety</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round(scenarioResults.finalState.coordination * 100)}%
                </div>
                <div className="text-sm text-gray-600">Team Coordination</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-orange-600">
                  {Math.round(scenarioResults.finalState.resourcesAvailable * 100)}%
                </div>
                <div className="text-sm text-gray-600">Resource Efficiency</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                <div className="text-2xl font-bold text-purple-600">
                  {scenarioResults.decisionHistory.length}
                </div>
                <div className="text-sm text-gray-600">Decisions Made</div>
              </div>
            </div>

            {/* Cascade Effects Summary */}
            {scenarioResults.allCascades.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Cascade Effects Triggered</h3>
                <div className="space-y-2">
                  {scenarioResults.allCascades.map((cascade: any, index: number) => (
                    <div key={index} className="bg-yellow-50 p-3 rounded">
                      <div className="text-sm">
                        <strong>Decision {index + 1}:</strong> Triggered {cascade.triggeredCascades.length} cascade effects
                      </div>
                      {cascade.criticalAlerts.map((alert: any, alertIndex: number) => (
                        <div key={alertIndex} className="text-xs text-red-600 mt-1">
                          • {alert.message}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setScenarioResults(null);
                  setScenario(null);
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Try Another Scenario
              </button>
              <button
                onClick={resetToHome}
                className="px-6 py-3 bg-gray-600 text-white rounded hover:bg-gray-700"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🚨 SmartResponder
          </h1>
          <p className="text-xl text-gray-600">
            AI-Powered Fire & EMS Training Scenarios
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Narrative-driven scenarios with real-world complexity and cascade effects
          </p>
        </div>

        {/* Scenario Generator */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Generate Enhanced Training Scenario</h2>
          <p className="text-gray-600 mb-6">
            Select a scenario type and difficulty level to generate a realistic, narrative-driven training scenario with dynamic cascade effects and critical thinking challenges
          </p>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Scenario Type</label>
                <div className="grid grid-cols-1 gap-2">
                  {scenarioTypes.map((type) => (
                    <label key={type.value} className="flex items-center space-x-3 p-2 border rounded cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="scenarioType"
                        value={type.value}
                        checked={selectedType === type.value}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="text-blue-600"
                      />
                      <div className="flex items-center space-x-2">
                        {React.createElement(type.icon, { className: `w-4 h-4 ${type.color}` })}
                        <span>{type.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Difficulty Level</label>
                <div className="space-y-2">
                  {difficultyLevels.map((level) => (
                    <label key={level.value} className="flex items-start space-x-3 p-3 border rounded cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="difficulty"
                        value={level.value}
                        checked={selectedDifficulty === level.value}
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                        className="text-blue-600 mt-1"
                      />
                      <div>
                        <div className="font-medium">{level.label}</div>
                        <div className="text-sm text-gray-600">{level.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={generateScenario} 
              disabled={loading || !selectedType || !selectedDifficulty}
              className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating Enhanced Scenario...' : 'Generate AI Scenario with Narrative Depth'}
            </button>
          </div>
        </div>

        {/* Generated Scenario Display */}
        {scenario && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold flex items-center mb-2">
                {scenarioTypes.find(t => t.value === scenario.type)?.icon && 
                  React.createElement(scenarioTypes.find(t => t.value === scenario.type)!.icon, {
                    className: `w-6 h-6 mr-2 ${scenarioTypes.find(t => t.value === scenario.type)?.color}`
                  })
                }
                {scenario.title}
                <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {scenario.difficulty}
                </span>
              </h2>
              <p className="text-gray-600">{scenario.description}</p>
            </div>
            
            {/* New Dynamic Features Highlight */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg mb-6">
              <h3 className="font-semibold text-green-800 mb-2">🚀 Enhanced with Dynamic Features:</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Real-time environment state tracking
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Cascade effects from poor decisions
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  Live performance analytics
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Backstory:</h4>
                <p className="text-gray-700 bg-gray-50 p-3 rounded">{scenario.backstory}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Location Details:</h4>
                <p className="text-gray-700 mb-2">{scenario.location.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-red-700 mb-1">Key Hazards:</h5>
                    <ul className="list-disc list-inside text-sm text-gray-600">
                      {scenario.location.hazards.map((hazard, index) => (
                        <li key={index}>{hazard}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-blue-700 mb-1">Available Resources:</h5>
                    <ul className="list-disc list-inside text-sm text-gray-600">
                      {scenario.location.resources.map((resource, index) => (
                        <li key={index}>{resource}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Training Overview:</h4>
                <p className="text-sm text-gray-600 mb-4">
                  This enhanced scenario includes {scenario.phases?.length || 0} training phases with narrative-driven decision points. 
                  Your choices will dynamically affect the environment and create realistic cascading consequences.
                </p>
                
                {/* Phase Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {scenario.phases.map((phase, index) => (
                    <div key={index} className="border rounded-lg p-3 bg-blue-50">
                      <h5 className="font-medium text-blue-800">{phase.title}</h5>
                      <p className="text-xs text-blue-600">{phase.description}</p>
                      <span className="text-xs text-gray-500">Time: {phase.timeElapsed} min</span>
                    </div>
                  ))}
                </div>
                
                {/* Play Scenario Button */}
                <div className="flex gap-4">
                  <button
                    onClick={startScenarioPlay}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Enhanced Training Scenario
                  </button>
                  <button
                    onClick={() => setScenario(null)}
                    className="px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                  >
                    Generate Different Scenario
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Learning Objectives:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {scenario.learningObjectives?.map((objective: string, index: number) => (
                    <li key={index} className="text-gray-700">{objective}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Key Learning Points:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {scenario.keyLearningPoints?.map((point: string, index: number) => (
                    <li key={index} className="text-gray-700">{point}</li>
                  ))}
                </ul>
              </div>

              {scenario.realWorldBasis && (
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">Real-World Basis:</h4>
                  <p className="text-sm text-yellow-700">{scenario.realWorldBasis}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>MVP Demo - Enhanced with Dynamic Cascade Effects</p>
          <p>Watch scenarios evolve in real-time based on your decisions</p>
        </div>
      </div>
    </div>
  );
}
