import { useState } from 'react'
import { Edit, MapPin, Star, Briefcase, FolderOpen, MessageSquare } from 'lucide-react'

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  
  const mockUser = {
    name: 'Alex Thompson',
    username: '@alexthompson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    location: 'Downtown Area',
    bio: 'Experienced graphic designer and part-time photographer. Love helping out neighbors with creative projects and odd jobs.',
    skills: ['Graphic Design', 'Photography', 'Adobe Creative Suite', 'Web Design', 'Handyman Work'],
    stats: {
      gigsCompleted: 24,
      projectsJoined: 8,
      rating: 4.8,
      reviewCount: 18
    }
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header */}
      <div className="card animate-slide-up">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={mockUser.avatar}
            alt={mockUser.name}
            className="w-20 h-20 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-semibold text-text-primary">
                {mockUser.name}
              </h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-1 text-text-secondary hover:text-text-primary transition-colors"
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm font-light text-text-secondary mb-2">
              {mockUser.username}
            </p>
            <div className="flex items-center gap-1 text-sm text-text-secondary">
              <MapPin className="w-4 h-4" />
              <span>{mockUser.location}</span>
            </div>
          </div>
        </div>

        <p className="text-base font-normal leading-relaxed text-text-primary mb-4">
          {mockUser.bio}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-semibold text-text-primary">
              {mockUser.stats.rating}
            </span>
          </div>
          <span className="text-sm text-text-secondary">
            ({mockUser.stats.reviewCount} reviews)
          </span>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-text-primary">Skills</h3>
          <div className="flex flex-wrap gap-1">
            {mockUser.skills.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Briefcase className="w-5 h-5 text-accent" />
            <span className="text-xl font-bold text-text-primary">
              {mockUser.stats.gigsCompleted}
            </span>
          </div>
          <p className="text-sm font-light text-text-secondary">
            Gigs Completed
          </p>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FolderOpen className="w-5 h-5 text-primary" />
            <span className="text-xl font-bold text-text-primary">
              {mockUser.stats.projectsJoined}
            </span>
          </div>
          <p className="text-sm font-light text-text-secondary">
            Projects Joined
          </p>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 py-2">
            <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-text-primary">
                Completed <span className="font-medium">Garden cleanup</span> gig
              </p>
              <p className="text-xs text-text-secondary">2 days ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-text-primary">
                Joined <span className="font-medium">Community Garden Website</span> project
              </p>
              <p className="text-xs text-text-secondary">1 week ago</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-2">
            <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-text-primary">
                Completed <span className="font-medium">Logo design</span> gig
              </p>
              <p className="text-xs text-text-secondary">1 week ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
