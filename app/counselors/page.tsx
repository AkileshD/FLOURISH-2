import RetroNavigation from "../../components/RetroNavigation"

export default function CounselorsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            meet our counselors
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            licensed mental health professionals dedicated to supporting skct students
          </p>
        </div>

        {/* Counselors Grid */}
        <div className="space-y-8">
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-lg font-semibold text-stone-800 mb-1">
                  dr. anya sharma
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  licensed clinical psychologist
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    anxiety
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    stress management
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    relationships
                  </span>
                </div>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
                  over 10 years experience using cognitive-behavioral approach to help 
                  students navigate academic and personal challenges.
                </p>
                <div className="space-y-1 font-mono text-xs text-stone-500">
                  <p>@ anya.sharma@wellness.edu</p>
                  <p>☎ +1 (555) 123-4567</p>
                  <p>⌖ wellness center, room 101</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-lg font-semibold text-stone-800 mb-1">
                  michael chen, lpc
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  licensed professional counselor
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    depression
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    grief
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    life transitions
                  </span>
                </div>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
                  provides compassionate person-centered space for students to explore 
                  feelings and develop coping mechanisms.
                </p>
                <div className="space-y-1 font-mono text-xs text-stone-500">
                  <p>@ michael.chen@wellness.edu</p>
                  <p>☎ +1 (555) 234-5678</p>
                  <p>⌖ wellness center, room 102</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 bg-stone-200 rounded-sm"></div>
              <div className="flex-1">
                <h3 className="font-mono text-lg font-semibold text-stone-800 mb-1">
                  dr. imani adebayo
                </h3>
                <p className="font-mono text-xs text-stone-600 mb-2">
                  clinical psychologist
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    trauma
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    cultural identity
                  </span>
                  <span className="px-2 py-1 bg-stone-100 border border-stone-200 border-dashed rounded-sm font-mono text-xs text-stone-700">
                    anxiety
                  </span>
                </div>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
                  specializes in culturally-sensitive therapy and trauma-informed care, 
                  creating safe environments for healing.
                </p>
                <div className="space-y-1 font-mono text-xs text-stone-500">
                  <p>@ imani.adebayo@wellness.edu</p>
                  <p>☎ +1 (555) 345-6789</p>
                  <p>⌖ wellness center, room 103</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → scheduling & contact
          </h3>
          <div className="space-y-2 font-mono text-xs text-stone-600">
            <p>• all counselors available monday-friday 9am-5pm</p>
            <p>• appointments can be scheduled online or by phone</p>
            <p>• emergency support available 24/7 through campus crisis line</p>
            <p>• initial consultations are free for all skct students</p>
          </div>
        </div>
      </main>
    </div>
  )
}
