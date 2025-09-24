"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import RetroNavigation from "../../../components/RetroNavigation"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    department: "",
    year: ""
  })
  const router = useRouter()

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    // Placeholder signup logic
    router.push("/auth/login")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            sign up
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            create your skct wellness account
          </p>
        </div>

        {/* Signup Form */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                full name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                placeholder="your full name"
                required
              />
            </div>

            <div>
              <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                email address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                placeholder="your.email@skct.edu"
                required
              />
            </div>

            <div>
              <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                confirm password
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                role
              </label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                required
              >
                <option value="">select your role</option>
                <option value="student">student</option>
                <option value="counsellor">counsellor</option>
                <option value="volunteer">volunteer</option>
              </select>
            </div>

            {formData.role === "student" && (
              <>
                <div>
                  <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                    department
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => handleInputChange("department", e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                    required
                  >
                    <option value="">select department</option>
                    <option value="cse">computer science & engineering</option>
                    <option value="ece">electronics & communication</option>
                    <option value="mech">mechanical engineering</option>
                    <option value="civil">civil engineering</option>
                    <option value="eee">electrical & electronics</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs font-semibold text-stone-800 mb-2 block">
                    year of study
                  </label>
                  <select
                    value={formData.year}
                    onChange={(e) => handleInputChange("year", e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 border-dashed rounded-sm font-mono text-xs focus:outline-none focus:border-stone-500"
                    required
                  >
                    <option value="">select year</option>
                    <option value="1">first year</option>
                    <option value="2">second year</option>
                    <option value="3">third year</option>
                    <option value="4">fourth year</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full px-4 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors"
            >
              create account →
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-stone-200 border-dashed">
            <p className="font-mono text-xs text-stone-600 text-center">
              already have an account?{" "}
              <Link href="/auth/login" className="text-stone-800 hover:underline">
                sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="flex items-start gap-3">
            <span className="font-mono text-blue-700 text-lg">~</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">privacy & confidentiality</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                your information is kept strictly confidential. we follow all privacy 
                regulations and only use data to provide you with better mental health support.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
