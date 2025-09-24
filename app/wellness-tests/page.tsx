import RetroNavigation from "@/components/RetroNavigation"
import Link from "next/link"

export default function WellnessTestsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            wellness assessments
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="text-stone-600 font-mono text-sm leading-relaxed">
            confidential assessments to understand your mental health at skct
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <div className="flex items-start gap-3">
            <span className="font-mono text-amber-700 text-lg">!</span>
            <div>
              <h3 className="font-mono text-sm font-semibold text-stone-800 mb-2">privacy notice</h3>
              <p className="font-mono text-xs text-stone-600 leading-relaxed">
                These assessments are completely confidential and designed to help you understand your wellbeing.
                Results are for your personal insight and can be shared with SKCT counselors if you choose.
              </p>
            </div>
          </div>
        </div>

        {/* Assessment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* PHQ-9 Assessment */}
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="font-mono text-blue-700 text-lg">?</span>
              <div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">phq-9 depression screening</h3>
                <p className="font-mono text-xs text-stone-600">patient health questionnaire - 9 items</p>
              </div>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              screening tool for depression symptoms. 9-question assessment about mood 
              and emotional wellbeing over the past two weeks.
            </p>
            <div className="flex items-center gap-4 font-mono text-xs text-stone-500 mb-4">
              <span>~ 5 min</span>
              <span>9 questions</span>
            </div>
            <Link href="/wellness-tests/phq9">
              <button className="w-full px-4 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
                start phq-9 →
              </button>
            </Link>
          </div>

          {/* GHQ-9 Assessment */}
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6">
            <div className="flex items-start gap-3 mb-4">
              <span className="font-mono text-emerald-700 text-lg">♡</span>
              <div>
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">ghq-9 general health</h3>
                <p className="font-mono text-xs text-stone-600">general health questionnaire - 9 items</p>
              </div>
            </div>
            <p className="font-mono text-xs text-stone-600 leading-relaxed mb-4">
              comprehensive screening for general mental health and psychological distress. 
              identifies areas of concern in overall psychological wellbeing.
            </p>
            <div className="flex items-center gap-4 font-mono text-xs text-stone-500 mb-4">
              <span>~ 5 min</span>
              <span>9 questions</span>
            </div>
            <Link href="/wellness-tests/ghq9">
              <button className="w-full px-4 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
                start ghq-9 →
              </button>
            </Link>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → what happens after assessment?
          </h3>
          <div className="space-y-3 font-mono text-xs text-stone-600">
            <p>
              after completing assessment, you receive personalized insights and 
              recommendations based on responses:
            </p>
            <div className="ml-4 space-y-1">
              <p>• self-care strategies and coping techniques</p>
              <p>• campus resources available at skct</p>
              <p>• recommendations for professional support if needed</p>
              <p>• follow-up assessment suggestions</p>
            </div>
            <p className="pt-3 text-stone-500 border-t border-stone-200 border-dashed">
              note: screening tools, not diagnostic instruments. for professional 
              evaluation contact skct counseling services.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
