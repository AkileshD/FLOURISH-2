import Link from "next/link"
import RetroNavigation from "../../../components/RetroNavigation"

export default function VolunteerDashboard() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            volunteer dashboard
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            support fellow students through peer assistance
          </p>
        </div>

        {/* Active Tasks */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → active tasks
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">peer support session</div>
                <div className="font-mono text-xs text-stone-600">today 15:00 - 16:00 in wellness center</div>
              </div>
              <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                details
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">forum monitoring</div>
                <div className="font-mono text-xs text-stone-600">review 3 new posts requiring peer support</div>
              </div>
              <Link href="/forum">
                <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                  review
                </button>
              </Link>
            </div>

            <div className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200 border-dashed rounded-sm">
              <div>
                <div className="font-mono text-xs font-semibold text-stone-800">wellness workshop prep</div>
                <div className="font-mono text-xs text-stone-600">prepare materials for stress management workshop</div>
              </div>
              <button className="px-3 py-1 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                prep
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-blue-700 text-lg">🤝</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                peer support
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              connect with students needing peer assistance
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              view requests →
            </button>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-emerald-700 text-lg">📚</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                wellness workshops
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              facilitate group sessions and workshops
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              schedule →
            </button>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-amber-700 text-lg">@</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                community engagement
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              monitor forum and provide peer responses
            </p>
            <Link href="/forum">
              <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
                engage →
              </button>
            </Link>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-stone-700 text-lg">📋</span>
              <h3 className="font-mono text-sm font-semibold text-stone-800">
                training resources
              </h3>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              access volunteer training materials and guidelines
            </p>
            <button className="px-4 py-2 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700">
              learn →
            </button>
          </div>
        </div>

        {/* Volunteer Stats */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → your volunteer impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">18</div>
              <div className="font-mono text-xs text-stone-600">students helped</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">5</div>
              <div className="font-mono text-xs text-stone-600">workshops facilitated</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">32</div>
              <div className="font-mono text-xs text-stone-600">volunteer hours</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-stone-800 mb-1">12</div>
              <div className="font-mono text-xs text-stone-600">forum responses</div>
            </div>
          </div>
        </div>

        {/* Recognition */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="flex items-start gap-3">
            <span className="font-mono text-yellow-600 text-lg">⭐</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">recognition</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                thank you for your dedication to supporting fellow students. your 
                volunteer work makes a real difference in the skct community.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
