import { useMemo, useState } from 'react'
import './App.css'

type Model = 'Claude 4.5' | 'GPT-5.2' | 'Gemini 3 Flash'

type Theory = {
  id: string
  title: string
  category: string
  status: 'Verified context' | 'Contested' | 'Debunked' | 'Open research'
  silenced: boolean
  summary: string
  fullResearch: string
  suppressionEvidence: string
  timeline: string[]
  sources: { label: string; outlet: string; url: string }[]
}

const models: Model[] = ['GPT-5.2', 'Claude 4.5', 'Gemini 3 Flash']

const theories: Theory[] = [
  {
    id: 'mk-ultra',
    title: 'MKUltra mind-control program',
    category: 'Government Programs',
    status: 'Verified context',
    silenced: true,
    summary:
      'A covert CIA program used drugs, sensory deprivation, and psychological experiments on unwitting subjects.',
    fullResearch:
      'The core claim is historically documented: the CIA ran MKUltra from the 1950s into the 1960s, and later congressional investigations exposed parts of the program. The open questions are not whether the program existed, but how much documentation was destroyed and how many victims were never identified.',
    suppressionEvidence:
      'CIA Director Richard Helms ordered many MKUltra records destroyed in 1973. Surviving financial records and Senate testimony became the backbone of the public record.',
    timeline: ['1953: MKUltra formally begins', '1973: Records destruction ordered', '1975: Church Committee hearings', '1977: Senate hearing expands public record'],
    sources: [
      { label: 'Project MKUltra Senate hearing', outlet: 'U.S. Senate', url: 'https://www.intelligence.senate.gov/sites/default/files/hearings/95mkultra.pdf' },
      { label: 'Family Jewels archive', outlet: 'CIA Reading Room', url: 'https://www.cia.gov/readingroom/collection/family-jewels' },
      { label: 'Church Committee reports', outlet: 'U.S. Senate', url: 'https://www.senate.gov/about/powers-procedures/investigations/church-committee.htm' },
    ],
  },
  {
    id: 'tuskegee',
    title: 'Tuskegee syphilis study cover-up',
    category: 'Medical Ethics',
    status: 'Verified context',
    silenced: true,
    summary:
      'U.S. public health researchers withheld treatment from Black men with syphilis for decades while observing disease progression.',
    fullResearch:
      'The study is a documented medical abuse case, not a fringe claim. It ran from 1932 until press exposure in 1972. Participants were misled, and penicillin was withheld after it became standard treatment.',
    suppressionEvidence:
      'The program continued inside official public health institutions for decades and ended only after public reporting forced national scrutiny.',
    timeline: ['1932: Study begins in Macon County', '1947: Penicillin becomes standard care', '1972: Associated Press exposes the study', '1997: Formal presidential apology'],
    sources: [
      { label: 'Tuskegee study timeline', outlet: 'CDC', url: 'https://www.cdc.gov/tuskegee/timeline.htm' },
      { label: 'Final report', outlet: 'U.S. Department of Health', url: 'https://biotech.law.lsu.edu/cphl/history/reports/tuskegee/tuskegee.htm' },
      { label: 'Presidential apology', outlet: 'The White House Archive', url: 'https://clintonwhitehouse4.archives.gov/textonly/New/Remarks/Fri/19970516-898.html' },
    ],
  },
  {
    id: 'ufos',
    title: 'UAP disclosure and military sightings',
    category: 'Aerospace & UAP',
    status: 'Open research',
    silenced: false,
    summary:
      'Claims that governments have hidden anomalous aerospace encounters, with some military footage and testimony now public.',
    fullResearch:
      'The strongest evidence supports that military personnel have observed unresolved aerial phenomena. It does not, by itself, prove extraterrestrial origin. A responsible research view separates documented UAP reporting systems from unsupported leaps about recovered nonhuman craft.',
    suppressionEvidence:
      'Pilots historically reported stigma and career risk around unusual sightings. Recent U.S. reporting channels were created partly to reduce that friction.',
    timeline: ['2004: Nimitz encounters reported', '2017: Public reporting accelerates', '2021: ODNI preliminary assessment', '2023: Congressional testimony expands debate'],
    sources: [
      { label: 'Preliminary assessment on UAP', outlet: 'ODNI', url: 'https://www.dni.gov/files/ODNI/documents/assessments/Prelimary-Assessment-UAP-20210625.pdf' },
      { label: 'NASA UAP independent study', outlet: 'NASA', url: 'https://science.nasa.gov/uap/' },
      { label: 'AARO public resources', outlet: 'U.S. Department of Defense', url: 'https://www.aaro.mil/' },
    ],
  },
  {
    id: 'watergate',
    title: 'Watergate political espionage',
    category: 'Political Operations',
    status: 'Verified context',
    silenced: true,
    summary:
      'A break-in and broader political spying operation tied to the Nixon campaign and followed by a high-level cover-up.',
    fullResearch:
      'Watergate is the archetype for a conspiracy that moved from allegation to documented public fact through reporting, investigations, tapes, and prosecutions. The lesson for the app is to track evidentiary status over time.',
    suppressionEvidence:
      'The cover-up included hush money, obstruction, pressure campaigns, and attempts to limit official investigations.',
    timeline: ['1972: DNC break-in', '1973: Senate Watergate hearings', '1974: Supreme Court orders tape release', '1974: Nixon resigns'],
    sources: [
      { label: 'Watergate special prosecution records', outlet: 'National Archives', url: 'https://www.archives.gov/research/investigations/watergate' },
      { label: 'United States v. Nixon', outlet: 'Oyez', url: 'https://www.oyez.org/cases/1973/73-1766' },
      { label: 'Watergate collection', outlet: 'Library of Congress', url: 'https://www.loc.gov/collections/watergate/' },
    ],
  },
  {
    id: 'panama-papers',
    title: 'Panama Papers offshore secrecy',
    category: 'Finance & Power',
    status: 'Verified context',
    silenced: false,
    summary:
      'A leaked archive exposed offshore companies used by political figures, wealthy individuals, and businesses worldwide.',
    fullResearch:
      'The Panama Papers were not a theory but a leak-driven investigation. They belong in the explorer because they show how hidden networks, shell companies, and financial secrecy can be documented with primary records and collaborative journalism.',
    suppressionEvidence:
      'The reporting relied on leaked documents and involved legal threats, political pressure, and major personal risk for journalists and sources.',
    timeline: ['2015: Leak shared with journalists', '2016: Coordinated publication begins', '2016: Global investigations and resignations follow'],
    sources: [
      { label: 'Panama Papers project', outlet: 'ICIJ', url: 'https://www.icij.org/investigations/panama-papers/' },
      { label: 'Offshore leaks database', outlet: 'ICIJ', url: 'https://offshoreleaks.icij.org/' },
      { label: 'Panama Papers reporting', outlet: 'Sueddeutsche Zeitung', url: 'https://panamapapers.sueddeutsche.de/' },
    ],
  },
  {
    id: 'cointelpro',
    title: 'COINTELPRO domestic surveillance',
    category: 'Government Programs',
    status: 'Verified context',
    silenced: true,
    summary:
      'FBI counterintelligence operations targeted civil-rights, antiwar, and political groups through surveillance and disruption.',
    fullResearch:
      'COINTELPRO demonstrates that some claims of state surveillance and disruption were later verified through documents. The public record includes FBI files, congressional findings, and historical archives.',
    suppressionEvidence:
      'The program remained hidden until activists obtained files from an FBI office in 1971, forcing broader public and congressional investigation.',
    timeline: ['1956: Program begins', '1971: Media, Pennsylvania FBI files exposed', '1975: Church Committee investigates', '1976: New oversight rules follow'],
    sources: [
      { label: 'COINTELPRO files', outlet: 'FBI Vault', url: 'https://vault.fbi.gov/cointel-pro' },
      { label: 'Church Committee overview', outlet: 'U.S. Senate', url: 'https://www.senate.gov/about/powers-procedures/investigations/church-committee.htm' },
      { label: 'Surveillance history', outlet: 'National Archives', url: 'https://www.archives.gov/research/investigations/fbi' },
    ],
  },
]

function App() {
  const dossierBoardUrl = `${import.meta.env.BASE_URL}dossier-board.png`
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Dossiers')
  const [selectedId, setSelectedId] = useState(theories[0].id)
  const [savedIds, setSavedIds] = useState<string[]>(['mk-ultra'])
  const [selectedModel, setSelectedModel] = useState<Model>('GPT-5.2')
  const [isResearching, setIsResearching] = useState(false)
  const [showSavedOnly, setShowSavedOnly] = useState(false)

  const categories = useMemo(
    () => ['All Dossiers', ...Array.from(new Set(theories.map((theory) => theory.category)))],
    [],
  )

  const visibleTheories = useMemo(() => {
    const search = query.trim().toLowerCase()

    return theories.filter((theory) => {
      const inCategory = selectedCategory === 'All Dossiers' || theory.category === selectedCategory
      const inSaved = !showSavedOnly || savedIds.includes(theory.id)
      const inSearch =
        !search ||
        [theory.title, theory.category, theory.summary, theory.fullResearch]
          .join(' ')
          .toLowerCase()
          .includes(search)

      return inCategory && inSaved && inSearch
    })
  }, [query, savedIds, selectedCategory, showSavedOnly])

  const selectedTheory = theories.find((theory) => theory.id === selectedId) ?? visibleTheories[0] ?? theories[0]

  const toggleSave = (id: string) => {
    setSavedIds((current) =>
      current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id],
    )
  }

  const triggerResearch = () => {
    setIsResearching(true)
    window.setTimeout(() => setIsResearching(false), 950)
  }

  return (
    <main
      className="app-shell"
      style={{ '--dossier-board': `url("${dossierBoardUrl}")` } as React.CSSProperties}
    >
      <aside className="sidebar" aria-label="Research categories">
        <div className="brand-block">
          <span className="brand-mark">CX</span>
          <div>
            <p className="eyeline">Classified research index</p>
            <h1>Conspiracy Theory Explorer</h1>
          </div>
        </div>

        <details className="folder" open>
          <summary>Category files</summary>
          <div className="category-stack">
            {categories.map((category) => (
              <button
                key={category}
                className={category === selectedCategory ? 'category active' : 'category'}
                type="button"
                onClick={() => setSelectedCategory(category)}
              >
                <span>{category}</span>
                <em>{category === 'All Dossiers' ? theories.length : theories.filter((item) => item.category === category).length}</em>
              </button>
            ))}
          </div>
        </details>

        <details className="folder" open>
          <summary>Saved dashboard</summary>
          <button
            className={showSavedOnly ? 'saved-toggle active' : 'saved-toggle'}
            type="button"
            onClick={() => setShowSavedOnly((value) => !value)}
          >
            {savedIds.length} bookmarked dossiers
          </button>
          <p className="login-note">Login required in production. This preview saves locally in session state.</p>
        </details>

        <div className="auth-panel">
          <button type="button">Login</button>
          <button type="button">Register</button>
        </div>
      </aside>

      <section className="workbench">
        <header className="command-bar">
          <label className="search-field">
            <span>Search or launch research</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search MKUltra, UAP, offshore finance..."
            />
          </label>

          <label className="model-select">
            <span>AI model</span>
            <select value={selectedModel} onChange={(event) => setSelectedModel(event.target.value as Model)}>
              {models.map((model) => (
                <option key={model}>{model}</option>
              ))}
            </select>
          </label>

          <button className="research-button" type="button" onClick={triggerResearch}>
            {isResearching ? 'Researching...' : 'Live research'}
          </button>
        </header>

        <div className="content-grid">
          <section className="dossier-list" aria-label="Theory dossiers">
            <div className="section-heading">
              <p>{visibleTheories.length} matching files</p>
              <span>{selectedCategory}</span>
            </div>

            {visibleTheories.map((theory) => (
              <article
                key={theory.id}
                className={theory.id === selectedTheory.id ? 'theory-card selected' : 'theory-card'}
                onClick={() => setSelectedId(theory.id)}
              >
                <div className="card-topline">
                  <span>{theory.category}</span>
                  {theory.silenced && <mark>Silenced</mark>}
                </div>
                <h2>{theory.title}</h2>
                <p>{theory.summary}</p>
                <div className="card-footer">
                  <span>{theory.status}</span>
                  <span>{theory.sources.length} sources</span>
                  <button
                    aria-label={`Save ${theory.title}`}
                    className={savedIds.includes(theory.id) ? 'bookmark saved' : 'bookmark'}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      toggleSave(theory.id)
                    }}
                  >
                    {savedIds.includes(theory.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </article>
            ))}
          </section>

          <section className="detail-panel" aria-label="Selected theory research">
            <div className="detail-stamp">{selectedTheory.status}</div>
            <div className="detail-title-row">
              <div>
                <p className="eyeline">Active dossier</p>
                <h2>{selectedTheory.title}</h2>
              </div>
              <button
                className={savedIds.includes(selectedTheory.id) ? 'bookmark large saved' : 'bookmark large'}
                type="button"
                onClick={() => toggleSave(selectedTheory.id)}
              >
                {savedIds.includes(selectedTheory.id) ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            <div className="research-output">
              <h3>{selectedModel} research brief</h3>
              <p>{isResearching ? 'Scanning indexed sources and preparing a fresh citation map...' : selectedTheory.fullResearch}</p>
            </div>

            <details className="evidence-drop" open>
              <summary>Suppression evidence</summary>
              <p>{selectedTheory.suppressionEvidence}</p>
            </details>

            <details className="evidence-drop" open>
              <summary>Timeline</summary>
              <ol>
                {selectedTheory.timeline.map((event) => (
                  <li key={event}>{event}</li>
                ))}
              </ol>
            </details>

            <details className="evidence-drop sources" open>
              <summary>Sources and citations</summary>
              <ul>
                {selectedTheory.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                    </a>
                    <span>{source.outlet}</span>
                  </li>
                ))}
              </ul>
            </details>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
