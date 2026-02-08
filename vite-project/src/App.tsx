import { useEffect, useState } from 'react'
import { enableTransliteration, type LanguageCode } from 'lipic-js'

const TRANSLITERATION_SELECTOR = [
  "input[type='text']",
  "input[type='email']",
  "input[type='url']",
  "input[type='tel']",
  "textarea",
  "[contenteditable='true']",
].join(', ')

const languages: Array<{ code: LanguageCode; label: string }> = [
  { code: 'hi', label: 'Hindi' },
  { code: 'mr', label: 'Marathi' },
  { code: 'bn', label: 'Bengali' },
  { code: 'gu', label: 'Gujarati' },
  { code: 'pa', label: 'Punjabi' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'ur', label: 'Urdu' },
]

function App() {
  const [language, setLanguage] = useState<LanguageCode>('hi')
  const [attachedCount, setAttachedCount] = useState(0)

  useEffect(() => {
    let mounted = true
    let cleanup: (() => void) | undefined

    const init = async () => {
      const session = await enableTransliteration({
        language,
        selector: TRANSLITERATION_SELECTOR,
        engineFactoryOptions: { isWasm: 'auto' },
      })

      if (!mounted) {
        session.detach()
        return
      }

      setAttachedCount(session.attachedCount)
      cleanup = () => session.detach()
    }

    init().catch((error: unknown) => {
      console.error('Failed to initialize Lipic transliteration:', error)
      setAttachedCount(0)
    })

    return () => {
      mounted = false
      cleanup?.()
    }
  }, [language])

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-8">
      <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Lipic JS Integration</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Transliteration-ready inputs</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Typing in any text input below will transliterate using the selected language.
            </p>
          </div>

          <label className="w-full max-w-xs text-sm sm:w-56">
            <span className="mb-2 block text-slate-300">Language</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as LanguageCode)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label} ({item.code})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <span className="text-sm text-slate-300">Text Input</span>
            <input
              type="text"
              placeholder="Type using English keyboard..."
              autoCorrect="off"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              inputMode="text"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            />
          </label>

          <label className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 sm:col-span-2">
            <span className="text-sm text-slate-300">Textarea</span>
            <textarea
              rows={4}
              placeholder="Write a longer paragraph..."
              autoCorrect="off"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            />
          </label>

          <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 sm:col-span-2">
            <span className="block text-sm text-slate-300">Contenteditable</span>
            <div
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-label="Editable transliteration area"
              className="min-h-32 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            />
          </div>
        </div>

        <p className="mt-6 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
          Active language: <strong>{language}</strong> | Attached targets: <strong>{attachedCount}</strong>
        </p>
      </section>
    </main>
  )
}

export default App
