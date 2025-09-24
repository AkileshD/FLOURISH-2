import Link from "next/link"
import RetroNavigation from "../../../components/RetroNavigation"

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            student dashboard
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            welcome back to skct wellness platform
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link href="/wellness-tests">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-blue-700 text-lg">?</span>
                <h3 className="font-mono text-sm font-semibold text-stone-800">
                  wellness assessments
                </h3>
              </div>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                take phq-9 or ghq-9 assessments to understand your mental health
              </p>
            </div>
          </Link>

          <Link href="/appointments">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-emerald-700 text-lg">+</span>
                <h3 className="font-mono text-sm font-semibold text-stone-800">
                  book session
                </h3>
              </div>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                schedule appointment with licensed counselors
              </p>
            </div>
          </Link>

          <Link href="/forum">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-amber-700 text-lg">@</span>
                <h3 className="font-mono text-sm font-semibold text-stone-800">
                  community forum
                </h3>
              </div>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                connect with fellow students and share experiences
              </p>
            </div>
          </Link>

          <Link href="/wellness-hub">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-stone-700 text-lg">∞</span>
                <h3 className="font-mono text-sm font-semibold text-stone-800">
                  wellness resources
                </h3>
              </div>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                access mindfulness tools, articles, and guided meditation
              </p>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → recent activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono text-stone-600">
              <span className="w-2 h-2 bg-stone-300 rounded-full"></span>
              <span>completed phq-9 assessment - 2 days ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-stone-600">
              <span className="w-2 h-2 bg-stone-300 rounded-full"></span>
              <span>joined mindfulness session - 1 week ago</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-stone-600">
              <span className="w-2 h-2 bg-stone-300 rounded-full"></span>
              <span>posted in community forum - 2 weeks ago</span>
            </div>
          </div>
        </div>

        {/* Wellness Stats */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → your progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">5</div>
              <div className="font-mono text-xs text-stone-600">sessions attended</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">12</div>
              <div className="font-mono text-xs text-stone-600">mindful minutes today</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">3</div>
              <div className="font-mono text-xs text-stone-600">assessments completed</div>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="flex items-start gap-3">
            <span className="font-mono text-red-700 text-lg">!</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">need immediate help?</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                crisis support available 24/7: call +1 (555) 911-HELP or visit 
                the wellness center (building a, 2nd floor)
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
