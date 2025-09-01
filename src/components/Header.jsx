import { MapPin, Plus } from 'lucide-react'

const Header = ({ onPostGig }) => {
  return (
    <header className="flex justify-between items-center animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">GigsLocal</h1>
        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-4 h-4 text-accent" />
          <span className="text-sm font-light text-text-secondary">Your neighborhood</span>
        </div>
      </div>
      
      <button 
        onClick={onPostGig}
        className="btn-primary flex items-center gap-2 animate-scale-in"
      >
        <Plus className="w-4 h-4" />
        Post
      </button>
    </header>
  )
}

export default Header
