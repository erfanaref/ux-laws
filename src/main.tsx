import { createRoot } from 'react-dom/client'
import { createPortal } from 'react-dom'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Lightbulb, Link2, Menu, Moon,
  Sun, X, Maximize2, Minimize2, Bot, ExternalLink,
} from 'lucide-react'
import { concepts } from './concepts'
import './style.css'
import './examples.css'

type Concept = typeof concepts[number]

function currentIndex() {
  return Math.max(0, concepts.findIndex(c => c.id === location.hash.slice(1)))
}

function Sidebar({ index, dark, toggleTheme, close }: {
  index: number, dark: boolean, toggleTheme: () => void, close?: () => void,
}) {
  return <>
    <div className="brand"><img src="./logo.svg" alt=""/>UX Laws
      {close && <button aria-label="Close menu" onClick={close}><X size={21}/></button>}
    </div>
    <nav aria-label="Concepts">
      <h2>Concepts</h2>
      {concepts.map(({id, title, icon: Icon}, i) =>
        <a key={id} href={'#' + id} onClick={close} aria-current={i === index ? 'page' : undefined}>
          <Icon size={18}/>{title}
        </a>)}
    </nav>
    <div className="sidebar-bottom">
      <a href="https://github.com/erfanaref/ux-laws/blob/main/skills/ux-laws/SKILL.md"
        target="_blank" rel="noopener noreferrer" aria-label="UX Laws agent skill on GitHub (opens in a new tab)">
        <Bot size={18}/> Agent skill <ExternalLink size={15}/>
      </a>
      <button role="switch" aria-checked={dark} onClick={toggleTheme}>
        {dark ? <Sun size={18}/> : <Moon size={18}/>} Dark mode <span className="switch"/>
      </button>
    </div>
  </>
}

function Share({ id }: { id: string }) {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2200)
    return () => clearTimeout(timer)
  }, [message])
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(new URL('#' + id, location.href).href)
      setMessage('Link copied')
    } catch {
      setMessage('Copy the URL from your browser')
    }
  }
  return <button className="share" onClick={copyLink} aria-label="Copy concept link">
    {message === 'Link copied' ? <Check size={16}/> : <Link2 size={16}/>}
    <span>Copy link</span>
    <span role="status">{message}</span>
  </button>
}

function Comparison({ concept, good }: { concept: Concept, good: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const inline = useRef<HTMLDivElement>(null)
  const zoomed = useRef<HTMLDivElement>(null)
  const [mount] = useState(() => document.createElement('div'))
  const [expanded, setExpanded] = useState(false)
  // Move one live demo between views so inputs and in-progress actions survive zooming.
  useLayoutEffect(() => {
    const stage = expanded ? zoomed : inline
    mount.className = 'demo-mount'
    stage.current?.append(mount)
    if (expanded) dialog.current?.showModal()
  }, [expanded, mount])
  const Example = concept.example
  const label = good ? 'Good design' : 'Bad design'
  const { title, detail } = good ? concept.good : concept.bad
  const Icon = good ? Check : X
  const badge = <div className="badge"><Icon size={16} strokeWidth={3}/>{label}</div>
  return <section className={good ? 'good' : 'bad'} aria-label={label}>
    {createPortal(<Example good={good}/>, mount)}
    <div className="stage" ref={inline}>
      {badge}
      <button className="expand" aria-label={'Expand ' + label} onClick={() => setExpanded(true)}>
        <Maximize2 size={16}/>
      </button>
    </div>
    <div className="explanation">
      <h2>{title}</h2>
      <p>{detail}</p>
    </div>
    <dialog ref={dialog} aria-label={label} onClose={() => setExpanded(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      <div className="stage" ref={zoomed}>
        {badge}
        <button className="expand" aria-label="Close preview" onClick={() => dialog.current?.close()}>
          <Minimize2 size={19}/>
        </button>
      </div>
    </dialog>
  </section>
}

function App() {
  const [index, setIndex] = useState(currentIndex)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const drawer = useRef<HTMLDialogElement>(null)
  const concept = concepts[index]

  function navigate(step: number) {
    const next = concepts[index + step]
    if (next) location.hash = next.id
  }

  useEffect(() => {
    document.title = concept.title + ' · UX Laws'
    function onHashChange() {
      setIndex(currentIndex())
      window.scrollTo(0, 0)
      drawer.current?.close()
    }
    function onKey(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || document.querySelector('dialog[open]') ||
          (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]'))) return
      if (e.key === 'ArrowLeft') navigate(-1)
      if (e.key === 'ArrowRight') navigate(1)
    }
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('keydown', onKey)
    }
  }, [index])

  function toggleTheme() {
    localStorage.setItem('theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }
  const sidebarProps = { index, dark, toggleTheme }
  return <div className={dark ? 'app dark' : 'app'}>
    <aside><Sidebar {...sidebarProps}/></aside>
    <dialog className="drawer" ref={drawer} aria-label="Concept navigation"
      onClick={e => { if (e.target === e.currentTarget) drawer.current?.close() }}>
      <div><Sidebar {...sidebarProps} close={() => drawer.current?.close()}/></div>
    </dialog>
    <main>
      <header>
        <button aria-label="Open menu" className="menu-trigger" onClick={() => drawer.current?.showModal()}><Menu size={22}/></button>
        <div className="progress">
          <span>Concept <b>{index + 1}</b> of {concepts.length}</span>
          <div aria-hidden="true">{concepts.map((c,i) => <i key={c.id} className={i <= index ? 'filled' : ''}/>)}</div>
        </div>
        <Share key={concept.id} id={concept.id}/>
        <div className="arrows">
          <button title="Previous concept (←)" aria-label="Previous concept" disabled={!index} onClick={() => navigate(-1)}><ChevronLeft size={19}/></button>
          <button title="Next concept (→)" aria-label="Next concept" disabled={index === concepts.length - 1} onClick={() => navigate(1)}><ChevronRight size={19}/></button>
        </div>
      </header>
      <article key={concept.id}>
        <h1 aria-live="polite">{concept.title}</h1>
        <p className="intro">{concept.intro}</p>
        <div className="comparison">
          <Comparison concept={concept} good={false}/>
          <Comparison concept={concept} good/>
        </div>
        <div className="takeaway"><Lightbulb size={22}/><div><h2>Key takeaway</h2><p>{concept.tip}</p></div></div>
        <footer>
          {index > 0 && <a href={'#' + concepts[index-1].id}><ArrowLeft size={17}/>Previous</a>}
          <a href={'#' + (concepts[index+1] ?? concepts[0]).id}>
            {index < concepts.length-1 ? 'Next concept' : 'Back to start'}<ArrowRight size={17}/>
          </a>
        </footer>
      </article>
    </main>
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)
