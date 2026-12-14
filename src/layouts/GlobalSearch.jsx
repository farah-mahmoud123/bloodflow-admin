import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { searchRecords } from '../services/searchService'
import './GlobalSearch.css'

function GlobalSearch() {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const boxRef = useRef(null)
  const results = searchRecords(term)

  useEffect(() => {
    const close = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) setOpen(false)
    }
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const clear = () => {
    setTerm('')
    setOpen(false)
  }

  return (
    <div className="gsearch" ref={boxRef}>
      <label className="topbar__search">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          aria-label="Search"
          placeholder="Search organizations, users, records"
          value={term}
          onChange={(e) => { setTerm(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
        />
      </label>

      {open && term.trim() && (
        <div className="gsearch__popover" role="listbox">
          {results.length > 0 ? (
            <>
              <ul>
                {results.map((result) => (
                  <li key={`${result.kind}-${result.key}`}>
                    <Link to={result.to} onClick={clear}>
                      <strong>{result.label}</strong><small>{result.kind}</small>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="gsearch__note">Searches sample demo records only.</p>
            </>
          ) : (
            <>
              <h3>No matching results</h3>
              <p>No permitted demo records match "{term.trim()}". Try another term or clear the search.</p>
              <button type="button" className="btn btn--secondary" onClick={clear}>Clear search</button>
              <p className="gsearch__note">Searches sample demo records only.</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch