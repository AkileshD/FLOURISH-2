"use client"

import { useState } from "react"
import Link from "next/link"
import RetroNavigation from "@/components/RetroNavigation"

export default function WellnessHubPage() {
  const [currentStreak, setCurrentStreak] = useState(7)
  const [todayMeditated, setTodayMeditated] = useState(false)

  const resources = [
    {
      title: "breathing exercises",
      description: "simple techniques for instant calm",
      category: "mindfulness",
      symbol: "~"
    },
    {
      title: "sleep hygiene guide",
      description: "tips for better rest and recovery",
      category: "wellness",
      symbol: "z"
    },
    {
      title: "study break activities",
      description: "quick ways to reset your mind",
      category: "productivity",
      symbol: "+"
    },
    {
      title: "anxiety toolkit",
      description: "strategies for managing worry",
      category: "mental health",
      symbol: "?"
    },
    {
      title: "healthy boundaries",
      description: "protecting your energy and time",
      category: "relationships",
      symbol: "|"
    },
    {
      title: "campus resources",
      description: "local support and services",
      category: "support",
      symbol: "@"
    }
  ]

  const handleMeditation = () => {
    if (!todayMeditated) {
      setTodayMeditated(true)
      setCurrentStreak(currentStreak + 1)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            wellness hub
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="text-stone-600 font-mono text-sm leading-relaxed">
            your toolkit for mental wellbeing and self-care at skct
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Mindfulness Tracker */}
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-emerald-700 text-lg">~</span>
              <h2 className="font-mono text-sm font-semibold text-stone-800">mindfulness tracker</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-stone-600">current streak</span>
                <span className="font-mono text-sm text-stone-800">{currentStreak} days</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-stone-600">today</span>
                <button
                  onClick={handleMeditation}
                  disabled={todayMeditated}
                  className={`font-mono text-xs px-3 py-1 rounded-sm border ${
                    todayMeditated 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  } transition-colors`}
                >
                  {todayMeditated ? 'completed ✓' : 'start session'}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Journal */}
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-blue-700 text-lg">"</span>
              <h2 className="font-mono text-sm font-semibold text-stone-800">quick journal</h2>
            </div>
            
            <textarea
              placeholder="how are you feeling right now?"
              className="w-full h-20 p-3 text-xs font-mono bg-stone-50 border border-stone-200 border-dotted rounded-sm resize-none focus:outline-none focus:ring-1 focus:ring-stone-400"
            />
            
            <button className="mt-2 px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
              save reflection
            </button>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="mb-8">
          <h2 className="font-mono text-lg text-stone-800 mb-6 text-center">
            wellness resources
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((resource, index) => (
              <Link key={index} href="#" className="group">
                <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="font-mono text-stone-600 text-lg">{resource.symbol}</span>
                    <div className="flex-1">
                      <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                        {resource.title}
                      </h3>
                      <p className="text-stone-600 text-xs font-mono leading-relaxed mb-2">
                        {resource.description}
                      </p>
                      <span className="inline-block px-2 py-1 bg-stone-100 text-stone-600 font-mono text-xs rounded-sm border border-stone-200">
                        {resource.category}
                      </span>
                    </div>
                  </div>
                  <div className="text-stone-600 text-xs font-mono group-hover:text-stone-800 transition-colors">
                    explore →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Community Section */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="text-center mb-6">
            <h2 className="font-mono text-lg text-stone-800 mb-3">
              connect with others
            </h2>
            <p className="text-stone-600 font-mono text-xs leading-relaxed max-w-2xl mx-auto">
              you're not alone in your wellness journey. join our community of skct students 
              supporting each other through shared experiences and encouragement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/forum" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-purple-700">""</span>
                  <h3 className="font-mono text-sm font-semibold text-stone-800">community forum</h3>
                </div>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-2">
                  share thoughts, seek advice, and support fellow students
                </p>
                <div className="text-stone-600 text-xs font-mono group-hover:text-stone-800 transition-colors">
                  join discussion →
                </div>
              </div>
            </Link>

            <Link href="/counselors" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-orange-700">@</span>
                  <h3 className="font-mono text-sm font-semibold text-stone-800">professional support</h3>
                </div>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-2">
                  connect with trained counselors available on campus
                </p>
                <div className="text-stone-600 text-xs font-mono group-hover:text-stone-800 transition-colors">
                  find counselor →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
