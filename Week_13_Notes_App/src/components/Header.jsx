import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import useNotes from '../hooks/useNotes'

function Header() {
  const { notes, status } = useNotes()
  const isReady = status === 'ready'
  const pinnedCount = notes.filter((note) => note.pinned).length

  return (
    <header className="border-b border-indigo-800 bg-indigo-600 text-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
        <div className="flex items-baseline gap-4">
          <Link
            to="/"
            className="rounded text-2xl font-bold tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {isReady ? `Notes (${notes.length})` : 'Notes'}
          </Link>
          {isReady && <p className="text-indigo-100">{pinnedCount} pinned</p>}
        </div>
        <Navbar />
      </div>
    </header>
  )
}

export default Header
