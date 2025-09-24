"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import RetroNavigation from "../../../components/RetroNavigation"

export default function AIMeditationPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(600) // 10 minutes default
  const [selectedType, setSelectedType] = useState("breathing")
  const [isGenerating, setIsGenerating] = useState(false)
  const [meditationScript, setMeditationScript] = useState("")

  const meditationTypes = [
    {
      id: "breathing",
      symbol: "~",
      title: "breathing meditation",
      description: "focus on your breath for calm and clarity"
    },
    {
      id: "body-scan",
      symbol: "♡",
      title: "body scan",
      description: "progressive relaxation through awareness"
    },
    {
      id: "mindfulness",
      symbol: "∞",
      title: "mindfulness",
      description: "present moment awareness and observation"
    },
    {
      id: "loving-kindness",
      symbol: "@",
      title: "loving kindness",
      description: "cultivate compassion for self and others"
    }
  ]

  const generateMeditation = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/meditation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: selectedType,
          duration: duration / 60 // convert to minutes
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMeditationScript(data.script)
      } else {
        setMeditationScript("I'm sorry, I'm having trouble generating your meditation right now. Let's try a simple breathing exercise: Close your eyes, breathe in for 4 counts, hold for 4, breathe out for 6. Repeat this rhythm and let your mind settle.")
      }
    } catch (error) {
      setMeditationScript("Let's practice some mindful breathing together. Find a comfortable position, close your eyes if you'd like, and simply focus on the natural rhythm of your breath.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handlePlay = () => {
    if (!meditationScript) {
      generateMeditation()
    }
    setIsPlaying(!isPlaying)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime(time => time + 1)
      }, 1000)
    } else if (currentTime >= duration) {
      setIsPlaying(false)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentTime, duration])

  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Link href="/wellness-hub" className="font-mono text-stone-600 hover:text-stone-800 transition-colors">
              ← back to wellness hub
            </Link>
          </div>
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            ai-guided meditation
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            personalized meditation sessions generated just for you
          </p>
        </div>

        {/* Meditation Type Selection */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → choose meditation type
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meditationTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 border border-dashed rounded-sm text-left transition-colors ${
                  selectedType === type.id
                    ? "bg-stone-100 border-stone-400"
                    : "bg-stone-50 border-stone-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-lg text-stone-700">{type.symbol}</span>
                  <h4 className="font-mono text-sm font-semibold text-stone-800">{type.title}</h4>
                </div>
                <p className="font-mono text-xs text-stone-600">{type.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Duration Selection */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → session duration
          </h3>
          <div className="flex gap-3">
            {[300, 600, 900, 1200].map((time) => (
              <button
                key={time}
                onClick={() => setDuration(time)}
                className={`px-4 py-2 font-mono text-xs border border-dashed rounded-sm transition-colors ${
                  duration === time
                    ? "bg-stone-800 text-white border-stone-800"
                    : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-white"
                }`}
              >
                {time / 60} min
              </button>
            ))}
          </div>
        </div>

        {/* Meditation Player */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                {meditationTypes.find(t => t.id === selectedType)?.title || "meditation session"}
              </h3>
              <p className="font-mono text-xs text-stone-600">
                {formatTime(currentTime)} / {formatTime(duration)}
              </p>
            </div>
            <button
              onClick={handlePlay}
              disabled={isGenerating}
              className="px-6 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 disabled:opacity-50 transition-colors"
            >
              {isGenerating ? "generating..." : isPlaying ? "pause" : "start"}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-stone-200 h-1 rounded-full mb-6">
            <div 
              className="bg-stone-600 h-1 rounded-full transition-all duration-1000"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>

          {/* Meditation Script */}
          {meditationScript && (
            <div className="bg-stone-50 border border-stone-200 border-dashed rounded-sm p-4">
              <p className="font-mono text-xs text-stone-700 leading-relaxed">
                {meditationScript}
              </p>
            </div>
          )}

          {!meditationScript && !isGenerating && (
            <div className="bg-stone-50 border border-stone-200 border-dashed rounded-sm p-4 text-center">
              <p className="font-mono text-xs text-stone-600">
                click start to generate your personalized meditation session
              </p>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → meditation tips
          </h3>
          <div className="space-y-2 font-mono text-xs text-stone-600">
            <p>• find a quiet, comfortable space where you won't be disturbed</p>
            <p>• sit with your back straight but relaxed</p>
            <p>• it's normal for your mind to wander - gently return focus</p>
            <p>• start with shorter sessions and gradually increase duration</p>
            <p>• consistency matters more than perfection</p>
          </div>
        </div>
      </main>
    </div>
  )
}
