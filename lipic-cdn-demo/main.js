const selector = [
  "input[type='text']",
  "input[type='email']",
  "input[type='url']",
  "input[type='tel']",
  'textarea',
  "[contenteditable='true']",
].join(', ')

const languageSelect = document.querySelector('#language')
const status = document.querySelector('#status')

let session = null

async function attachTransliteration(language) {
  if (session) {
    session.detach()
    session = null
  }

  status.textContent = 'Initializing transliteration...'

  session = await window.LipicJS.enableTransliteration({
    language,
    selector,
    engineFactoryOptions: { isWasm: 'auto' },
  })

  status.textContent = `Language: ${language} | Attached targets: ${session.attachedCount}`
}

languageSelect.addEventListener('change', async (event) => {
  const nextLanguage = event.target.value

  try {
    await attachTransliteration(nextLanguage)
  } catch (error) {
    console.error('Lipic initialization failed:', error)
    status.textContent = 'Failed to initialize transliteration. Check console.'
  }
})

window.addEventListener('beforeunload', () => {
  session?.detach()
})

attachTransliteration(languageSelect.value).catch((error) => {
  console.error('Lipic initialization failed:', error)
  status.textContent = 'Failed to initialize transliteration. Check console.'
})
