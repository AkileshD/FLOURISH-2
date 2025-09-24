import Link from "next/link"
import RetroNavigation from "../../components/RetroNavigation"

export default function AssessmentPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            mental health assessment
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            comprehensive evaluation to understand your current wellbeing
          </p>
        </div>

        {/* Assessment Options */}
        <div className="space-y-6 mb-8">
          <Link href="/wellness-tests/phq9">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <span className="font-mono text-blue-700 text-lg">?</span>
                <div className="flex-1">
                  <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                    phq-9 depression screening
                  </h3>
                  <p className="font-mono text-xs text-stone-600 leading-relaxed">
                    patient health questionnaire to assess depression symptoms 
                    over the past two weeks. widely used clinical tool.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-stone-500">
                <span>~ 5 minutes</span>
                <span>9 questions</span>
                <span>→ start assessment</span>
              </div>
            </div>
          </Link>

          <Link href="/wellness-tests/ghq9">
            <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 hover:bg-stone-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-3 mb-3">
                <span className="font-mono text-emerald-700 text-lg">♡</span>
                <div className="flex-1">
                  <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                    ghq-9 general health questionnaire
                  </h3>
                  <p className="font-mono text-xs text-stone-600 leading-relaxed">
                    comprehensive screening for general mental health and 
                    psychological distress. identifies overall wellbeing concerns.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-stone-500">
                <span>~ 5 minutes</span>
                <span>9 questions</span>
                <span>→ start assessment</span>
              </div>
            </div>
          </Link>
        </div>

        {/* What to Expect */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → what to expect
          </h3>
          <div className="space-y-3 font-mono text-xs text-stone-600">
            <p>• questions about your mood, feelings, and behaviors</p>
            <p>• completely confidential and secure</p>
            <p>• results provided immediately with personalized insights</p>
            <p>• recommendations for next steps and support resources</p>
            <p>• option to share results with skct counselors</p>
          </div>
        </div>

        {/* Before You Start */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → before you start
          </h3>
          <div className="space-y-3 font-mono text-xs text-stone-600">
            <p>• find a quiet, private space where you won't be interrupted</p>
            <p>• answer honestly - there are no right or wrong answers</p>
            <p>• think about how you've been feeling recently</p>
            <p>• remember this is a screening tool, not a diagnosis</p>
            <p>• results are meant to guide you toward appropriate support</p>
          </div>
        </div>

        {/* Support Information */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <div className="flex items-start gap-3">
            <span className="font-mono text-amber-700 text-lg">!</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">support available</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed mb-3">
                regardless of your assessment results, support is always available. 
                the skct wellness team is here to help you navigate your mental health journey.
              </p>
              <div className="space-y-1 font-mono text-xs text-stone-600">
                <p>• counseling services: wellness center (building a, 2nd floor)</p>
                <p>• crisis support: +1 (555) 911-HELP (24/7)</p>
                <p>• peer support: volunteer program through student services</p>
                <p>• online resources: wellness hub and mindfulness tools</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
