'use client';

import React, { useState } from 'react';
import { Flame, Heart, Car, Play, ArrowLeft, Wind, Zap } from 'lucide-react';
import EnhancedScenarioPlayer from '@/components/EnhancedScenarioPlayer';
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
      alert('Please select both scenario type and difficulty level');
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

      const data = await response.json();
      
      if (data.success) {
        setScenario(data.scenario);
        setPlayingScenario(data.scenario);
      } else {
        alert('Failed to generate scenario: ' + data.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate scenario. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioComplete = (results: any) => {
    setScenarioResults(results);
    setPlayingScenario(null);
  };

  const handleBackToHome = () => {
    setPlayingScenario(null);
    setScenarioResults(null);
    setScenario(null);
  };

  if (playingScenario) {
    return (
      <div>
        <button
          onClick={handleBackToHome}
          className="fixed top-4 left-4 z-50 bg-black/50 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-black/70"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <EnhancedScenarioPlayer
          scenario={playingScenario}
          onComplete={handleScenarioComplete}
        />
      </div>
    );
  }

  if (scenarioResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={handleBackToHome}
            className="mb-6 flex items-center space-x-2 text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-center mb-8">Scenario Complete!</h1>
            <div className="text-center">
              <p className="text-lg text-gray-600 mb-4">
                Performance Score: {scenarioResults.performanceScore}/100
              </p>
              <p className="text-sm text-gray-500">
                You completed the scenario with {scenarioResults.totalCascadeEffects} cascade effects triggered.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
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
        </div>

        {/* Main Content */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Classic Training Mode
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced Fire/EMS scenario training with enhanced decision-making practice
          </p>
        </div>

        {/* Scenario Type Selection */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-center mb-6">Select Scenario Type</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {scenarioTypes.map((type) => (
              <div
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedType === type.value ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="text-center">
                  <type.icon className={`w-12 h-12 mx-auto mb-3 ${type.color}`} />
                  <h4 className="font-semibold">{type.label}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-center mb-6">Select Difficulty</h3>
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {difficultyLevels.map((level) => (
              <div
                key={level.value}
                onClick={() => setSelectedDifficulty(level.value)}
                className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg ${
                  selectedDifficulty === level.value ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <h4 className="text-xl font-semibold mb-2">{level.label}</h4>
                <p className="text-gray-600 text-sm">{level.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={generateScenario}
            disabled={loading || !selectedType || !selectedDifficulty}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating Scenario...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Generate Enhanced Scenario</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
