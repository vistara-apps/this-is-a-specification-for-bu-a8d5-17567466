import { useState } from 'react'
import { Search, MapPin, DollarSign, Clock } from 'lucide-react'
import GigCard from './GigCard'

const GigFeed = () => {
  const [searchTerm, setSearchTerm] = useState('')
  
  const mockGigs = [
    {
      id: 1,
      title: 'Help moving furniture',
      description: 'Need help moving a couch and dining table to new apartment. Should take about 2 hours.',
      payment: 50,
      location: '0.3 miles away',
      timeAgo: '2 hours ago',
      poster: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b601?w=40&h=40&fit=crop&crop=face'
      }
    },
    {
      id: 2,
      title: 'Dog walking service',
      description: 'Looking for someone to walk my golden retriever twice a day for the next week.',
      payment: 25,
      location: '0.5 miles away',
      timeAgo: '4 hours ago',
      poster: {
        name: 'Mike Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
      }
    },
    {
      id: 3,
      title: 'Grocery shopping help',
      description: 'Need someone to pick up groceries for elderly neighbor. List provided.',
      payment: 30,
      location: '0.2 miles away',
      timeAgo: '6 hours ago',
      poster: {
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
      }
    },
    {
      id: 4,
      title: 'Garden cleanup',
      description: 'Spring cleanup needed - weeding, pruning, and general tidying of small backyard.',
      payment: 75,
      location: '0.8 miles away',
      timeAgo: '1 day ago',
      poster: {
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
      }
    }
  ]

  const filteredGigs = mockGigs.filter(gig =>
    gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gig.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-4 pb-20">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          placeholder="Search gigs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10 w-full"
        />
      </div>

      <div className="space-y-3">
        {filteredGigs.map((gig) => (
          <GigCard key={gig.id} gig={gig} />
        ))}
      </div>

      {filteredGigs.length === 0 && (
        <div className="text-center py-8">
          <div className="text-text-secondary text-sm">
            No gigs found matching your search.
          </div>
        </div>
      )}
    </div>
  )
}

export default GigFeed
