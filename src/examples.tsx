import { useEffect, useState } from 'react'
import {
  ArrowRight, Check, CircleAlert, CircleCheck, CircleX, Clock3, Copy, Ellipsis,
  FileText, Heart, LoaderCircle, Mail, MapPin, Save, ShoppingBag, TrainFront, X,
} from 'lucide-react'
import shoe from './assets/runner.webp'
import alps from './assets/alps.webp'

type Variant = { good: boolean }

export function Shop({ good }: Variant) {
  const [size, setSize] = useState(9)
  const [added, setAdded] = useState(false)
  const [liked, setLiked] = useState(false)
  return <div className="sample shop">
    <div className="shoe">
      <img src={shoe} alt="Orange running shoe" />
      <button aria-label="Favorite shoe" aria-pressed={liked} title={liked ? 'Remove from favorites' : 'Add to favorites'}
        onClick={() => setLiked(!liked)}><Heart size={17} fill={liked ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="product">
      <div className="row"><strong>Aero Runner</strong><b>$120</b></div>
      <div className="size-label">Size (US)</div>
      <div className="sizes" role="group" aria-label="US shoe size">
        {[7, 8, 9, 10, 11].map(n => <button key={n} aria-pressed={size === n}
          disabled={n === 10} title={good && n === 10 ? 'Sold out' : undefined}
          onClick={() => { setSize(n); setAdded(false) }}>{n}</button>)}
      </div>
      <button className="bag" aria-live="polite" onClick={() => setAdded(!added)}>
        {good && (added ? <Check size={16}/> : <ShoppingBag size={16}/>)}
        {added ? `Size ${size} in bag · Remove` : 'Add to bag'}
      </button>
    </div>
  </div>
}

export function Trip({ good }: Variant) {
  return <div className="sample ticket">
    <div className="row"><span><TrainFront size={18}/> Alpine Express</span><strong>€48</strong></div>
    <div className="stops">
      <div><strong>Zürich HB</strong><span>08:02</span></div>
      <div><strong>Interlaken Ost</strong><span>09:56</span></div>
    </div>
    <div className="row"><span>IC 81 {good && '·'} Second class</span><span>1h 54m</span></div>
  </div>
}

export function Address() {
  return <div className="sample address">
    <strong>Delivery address</strong>
    <div className="fields">
      {['Full name', 'Street address', 'City', 'Postal code'].map((label, i) =>
        <label key={label}>{label}
          <input autoComplete="off" defaultValue={['Alex Morgan', '24 Oak Street', 'Portland', '97205'][i]} />
        </label>)}
    </div>
  </div>
}

export function Article() {
  return <div className="sample article">
    <img src={alps} alt="Mountain lake" />
    <div>
      <small>Trail notes</small>
      <strong>A day in the Swiss Alps</strong>
      <p>The trail starts by the lake and climbs above the tree line. Pack a light jacket for the windy ridge.</p>
    </div>
  </div>
}

export function Orders({ good }: Variant) {
  return <div className="sample orders">
    <strong>Recent orders</strong>
    {(['Paid', 'Pending', 'Failed'] as const).map((status, i) => {
      const Icon = [CircleCheck, Clock3, CircleX][i]
      return <div className="row" key={status}>
        <span>#{1832 - i}</span>
        <span className={status}>{good && <Icon size={14}/>}{status}</span>
      </div>
    })}
  </div>
}

export function Files() {
  const [current, setCurrent] = useState(0)
  return <div className="sample files">
    <strong>Workspace</strong>
    <div>
      <small>Recent files</small>
      {['Design brief', 'Product roadmap', 'Meeting notes'].map((file, i) =>
        <button key={file} aria-pressed={current === i} onClick={() => setCurrent(i)}>
          <FileText size={17}/>{file}{current === i && <Check size={16}/>}
        </button>)}
    </div>
  </div>
}

export function Menu() {
  const [open, setOpen] = useState(true)
  const [pinned, setPinned] = useState(false)
  const [duplicate, setDuplicate] = useState(false)
  return <div className="sample projects" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
    <strong>My projects</strong>
    <div className="row">Website{pinned && ' ★'}
      <button aria-expanded={open} aria-label="Website actions" onClick={() => setOpen(!open)}><Ellipsis size={19}/></button>
    </div>
    {open && <div className="popup">
      <button onClick={() => { setPinned(!pinned); setOpen(false) }}>{pinned ? 'Unpin' : 'Pin'} project</button>
      <button onClick={() => { setDuplicate(!duplicate); setOpen(false) }}>{duplicate ? 'Remove copy' : 'Duplicate'}</button>
    </div>}
    <div className="row">Brand kit</div>
    <div className="row">Marketing</div>
    {duplicate && <div className="row">Website copy</div>}
  </div>
}

export function Actions({ good }: Variant) {
  const [name, setName] = useState('Field notes')
  const [saved, setSaved] = useState('Draft')
  const [message, setMessage] = useState('')
  return <div className="sample actions">
    <strong>Edit document</strong>
    <label>Document title
      <input value={name} onChange={e => { setName(e.target.value); setMessage('') }} />
    </label>
    <div>
      <button onClick={() => { setName(saved); setMessage('Changes canceled') }}><X size={good ? 18 : 30}/>Cancel</button>
      <button disabled={!name.trim()} onClick={() => { setSaved(name); setMessage('Changes saved') }}><Save size={good ? 18 : 30}/>Save</button>
    </div>
    <small role="status">{message}</small>
  </div>
}

export function Newsletter({ good }: Variant) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'loading' | 'success'>('idle')
  useEffect(() => {
    if (state !== 'loading') return
    const timeout = setTimeout(() => setState('success'), 1400)
    return () => clearTimeout(timeout)
  }, [state])
  const busy = state === 'loading'
  const success = state === 'success'
  const invalid = state === 'error'
  return <form className="sample newsletter" noValidate onSubmit={e => {
    e.preventDefault()
    setState(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()) ? 'loading' : 'error')
  }}>
    <Mail size={25}/>
    <strong>Design digest</strong>
    <p>One design tip every Friday.</p>
    <input type="email" aria-label="Email address" placeholder="you@example.com" autoComplete="off"
      value={email} disabled={good && busy} aria-invalid={good && invalid}
      onChange={e => { setEmail(e.target.value); setState('idle') }} />
    <span role="status">
      {good && (invalid ? <span className="invalid">Enter a full address like hi@example.com.</span>
        : email && !email.includes('@') ? <span className="warning"><CircleAlert size={14}/>Missing the @ symbol</span> : null)}
    </span>
    <button disabled={good && (!email.trim() || busy || success)} aria-live="polite">
      {good && busy ? <><LoaderCircle size={16}/> Subscribing…</> : good && success ? <><Check size={16}/> Subscribed</> : 'Subscribe'}
    </button>
  </form>
}

export function CopyCode({ good }: Variant) {
  const [notice, setNotice] = useState('')
  useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => setNotice(''), 2200)
    return () => clearTimeout(timeout)
  }, [notice])
  async function copy() {
    try {
      await navigator.clipboard.writeText('TRAIL20')
      if (good) setNotice('Code copied')
    } catch {
      setNotice('Select TRAIL20 to copy manually')
    }
  }
  return <div className="sample coupon">
    <strong>Save 20%</strong>
    <p>Use this code at checkout.</p>
    <div className="row"><b>TRAIL20</b>
      <button onClick={copy} aria-label="Copy discount code">
        {notice === 'Code copied' ? <Check size={19}/> : <Copy size={19}/>}
      </button>
    </div>
    <div role="status">{notice && <span>{notice}</span>}</div>
  </div>
}

export function Destination() {
  return <div className="sample destination">
    <img src={alps} alt="Sunlight reflecting on a lake beneath the Swiss Alps" />
    <div>
      <strong>Swiss Alps</strong>
      <span><MapPin size={16}/>Interlaken <ArrowRight size={16}/> Lucerne</span>
      <span>5 days from €620</span>
    </div>
  </div>
}
