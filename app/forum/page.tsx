import RetroNavigation from "../../components/RetroNavigation"

export default function ForumPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <RetroNavigation />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white border border-stone-200 border-dashed rounded-sm p-6 mb-8">
          <h1 className="text-2xl font-mono text-stone-800 mb-3" style={{ letterSpacing: '-0.02em' }}>
            skct community forum
          </h1>
          <div className="w-16 h-px bg-stone-300 mb-4"></div>
          <p className="font-mono text-sm text-stone-600 leading-relaxed">
            safe space for sri krishna college students to connect and share
          </p>
        </div>

        {/* New Post Button */}
        <div className="mb-8">
          <button className="px-4 py-3 font-mono text-xs bg-stone-800 text-white rounded-sm hover:bg-stone-700 transition-colors">
            + start new conversation
          </button>
        </div>

        {/* Forum Threads */}
        <div className="space-y-4">
          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-4">
            <div className="flex items-start gap-3 mb-3">
              <span className="font-mono text-blue-700 text-sm">?</span>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  struggling to balance classes and social life at skct
                </h3>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-2">
                  having trouble finding balance between coursework and friendships. 
                  anyone else from skct going through this?
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500">
                  <span>12 replies</span>
                  <span>24 votes</span>
                  <span>5h ago</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-4">
            <div className="flex items-start gap-3 mb-3">
              <span className="font-mono text-emerald-700 text-sm">!</span>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  tips for dealing with exam anxiety?
                </h3>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-2">
                  every exam season i get so anxious. does skct have specific 
                  resources for this?
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500">
                  <span>25 replies</span>
                  <span>45 votes</span>
                  <span>1d ago</span>
                  <span>~ pinned</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 border-dashed rounded-sm p-4">
            <div className="flex items-start gap-3 mb-3">
              <span className="font-mono text-amber-700 text-sm">@</span>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-semibold text-stone-800 mb-1">
                  finding study groups for engineering subjects
                </h3>
                <p className="font-mono text-xs text-stone-600 leading-relaxed mb-2">
                  looking for people to form study groups for core engineering 
                  subjects. better together!
                </p>
                <div className="flex items-center gap-4 font-mono text-xs text-stone-500">
                  <span>8 replies</span>
                  <span>15 votes</span>
                  <span>3d ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="mt-8 bg-white border border-stone-200 border-dashed rounded-sm p-6">
          <h3 className="font-mono text-sm font-semibold text-stone-800 mb-4">
            → community guidelines
          </h3>
          <div className="space-y-2 font-mono text-xs text-stone-600">
            <p>• be respectful and supportive of fellow students</p>
            <p>• maintain confidentiality and privacy</p>
            <p>• no academic dishonesty discussions</p>
            <p>• seek professional help for serious concerns</p>
          </div>
        </div>
      </main>
    </div>
  )
}
