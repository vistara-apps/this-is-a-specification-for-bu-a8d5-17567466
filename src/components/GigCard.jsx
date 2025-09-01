import { MapPin, DollarSign, Clock, MessageCircle } from 'lucide-react'

const GigCard = ({ gig }) => {
  const handleApply = () => {
    alert(`Applied for: ${gig.title}`)
  }

  const handleMessage = () => {
    alert(`Start conversation about: ${gig.title}`)
  }

  return (
    <div className="card-gig animate-slide-up">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={gig.poster.avatar}
          alt={gig.poster.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-text-primary mb-1">
            {gig.title}
          </h3>
          <p className="text-sm font-light text-text-secondary">
            by {gig.poster.name}
          </p>
        </div>
      </div>

      <p className="text-base font-normal leading-relaxed text-text-primary mb-4">
        {gig.description}
      </p>

      <div className="flex items-center gap-4 mb-4 text-sm text-text-secondary">
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-accent" />
          <span className="font-medium">${gig.payment}</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{gig.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{gig.timeAgo}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={handleApply}
          className="btn-primary flex-1"
        >
          Apply
        </button>
        <button 
          onClick={handleMessage}
          className="btn-outline"
        >
          <MessageCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default GigCard
