import Link from "next/link"
import RetroNavigation from "../../../components/RetroNavigation"

export default function CounsellorDashboard() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            counsellor dashboard
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            manage appointments and support skct students
          </p>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → today's appointments
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">09:00 - 10:00</div>
                <div className="font-mono text-xs text-stone-600">student consultation (room 101)</div>
              </div>
              <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                notes
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">11:00 - 12:00</div>
                <div className="font-mono text-xs text-stone-600">group therapy session (room 102)</div>
              </div>
              <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                notes
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">14:00 - 15:00</div>
                <div className="font-mono text-xs text-stone-600">virtual session</div>
              </div>
              <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                join
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-blue-700 text-lg">📋</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                student assessments
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              review recent phq-9 and ghq-9 assessment results
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              view results →
            </button>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-emerald-700 text-lg">📅</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                manage schedule
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              update availability and appointment slots
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              edit schedule →
            </button>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-amber-700 text-lg">@</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                forum moderation
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              monitor community discussions and provide guidance
            </p>
            <Link href="/forum">
              <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                moderate →
              </button>
            </Link>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-stone-700 text-lg">📊</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                analytics
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              view wellness trends and student progress data
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              view data →
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → this week's overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">23</div>
              <div className="font-mono text-xs text-stone-600">sessions completed</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">8</div>
              <div className="font-mono text-xs text-stone-600">new students</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">15</div>
              <div className="font-mono text-xs text-stone-600">assessments reviewed</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">3</div>
              <div className="font-mono text-xs text-stone-600">forum responses</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
