import RetroNavigation from "../../components/RetroNavigation"

export default function AppointmentsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            book session
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            schedule with mental health professionals at skct
          </p>
        </div>

        {/* Counselors */}
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  dr. anya sharma
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  anxiety • stress management • relationships
                </p>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-3">
                  cognitive-behavioral approach to help students navigate 
                  academic and personal challenges.
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500 mb-4">
                  <span>~ wellness center, room 101</span>
                  <span>in-person & virtual</span>
                </div>
                <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
                  schedule →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  michael chen, lpc
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  depression • grief • life transitions
                </p>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-3">
                  compassionate person-centered space for students to explore 
                  feelings and develop coping mechanisms.
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500 mb-4">
                  <span>~ wellness center, room 102</span>
                  <span>in-person & virtual</span>
                </div>
                <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
                  schedule →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  dr. imani adebayo
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  trauma • cultural identity • anxiety
                </p>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-3">
                  culturally-sensitive therapy and trauma-informed care, 
                  creating safe environment for healing.
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500 mb-4">
                  <span>~ wellness center, room 103</span>
                  <span>in-person & virtual</span>
                </div>
                <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
                  schedule →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="flex items-start gap-3">
            <span className="font-mono text-amber-700 text-lg">!</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">booking information</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                sessions available monday-friday 9am-5pm. emergency support 
                available 24/7 through campus crisis line. please arrive 10 
                minutes early for first appointment.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
