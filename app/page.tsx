import RetroNavigation from "@/components/RetroNavigation"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
              skct wellness space
            </h1>
            <div className="w-24 h-px bg-stone-300 mx-auto mb-4"></div>
            <p className="text-stone-600 font-mono text-sm leading-relaxed max-w-2xl mx-auto">
              your personal corner for mental wellbeing and growth at sri krishna college of technology. 
              we're here to support you, one small step at a time.
            </p>
          </div>
          
          <div className="text-center">
            <Link
              href="/wellness-tests"
              className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors border border-stone-800"
            >
              start wellness check →
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-mono text-stone-800 mb-6 text-center">
            how can we support you today?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/wellness-tests" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-amber-50 border border-amber-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-amber-700 font-bold">?</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">wellness tests</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  take phq-9 and ghq-9 assessments to understand your mental health state.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  take assessment →
                </div>
              </div>
            </Link>

            <Link href="/chatbot" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-emerald-700 font-bold">∞</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">cookie ai assistant</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  get personalized support and guidance available 24/7 from our ai companion.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  start chatting →
                </div>
              </div>
            </Link>

            <Link href="/wellness-hub" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-blue-50 border border-blue-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-blue-700 font-bold">♡</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">wellness hub</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  explore curated resources, meditations, and tools for mental wellbeing.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  explore resources →
                </div>
              </div>
            </Link>

            <Link href="/forum" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-purple-50 border border-purple-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-purple-700 font-bold">""</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">community forum</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  connect with peers, share experiences, and support each other.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  join community →
                </div>
              </div>
            </Link>

            <Link href="/counselors" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-orange-50 border border-orange-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-orange-700 font-bold">@</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">skct counselors</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  connect with certified counselors available on campus.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  find counselor →
                </div>
              </div>
            </Link>

            <Link href="/appointments" className="group">
              <div className="bg-stone-50 border border-stone-200 border-dotted rounded-sm p-4 hover:bg-white transition-colors">
                <div className="w-10 h-10 bg-green-50 border border-green-200 border-dashed rounded-sm flex items-center justify-center mb-3">
                  <span className="font-mono text-green-700 font-bold">+</span>
                </div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">appointments</h3>
                <p className="text-stone-600 text-xs font-mono leading-relaxed mb-3">
                  schedule one-on-one sessions with our wellness team.
                </p>
                <div className="flex items-center text-stone-600 text-xs font-mono hover:text-stone-800 transition-colors">
                  book session →
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 lg:p-8">
          <h3 className="text-lg font-mono text-stone-800 mb-6 text-center">
            about skct wellness services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-600">
            <div className="bg-stone-50/50 border border-stone-200 border-dotted rounded-sm p-4">
              <h4 className="font-mono text-sm font-semibold text-stone-800 mb-3">on-campus support</h4>
              <p className="text-xs font-mono leading-relaxed">
                all counseling services are available right here at sri krishna college of technology campus. 
                our professional counselors understand the unique challenges faced by skct students.
              </p>
            </div>
            <div className="bg-stone-50/50 border border-stone-200 border-dotted rounded-sm p-4">
              <h4 className="font-mono text-sm font-semibold text-stone-800 mb-3">confidential & safe</h4>
              <p className="text-xs font-mono leading-relaxed">
                your privacy is our priority. all interactions, assessments, and counseling sessions are completely
                confidential and conducted in a safe, supportive environment.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
