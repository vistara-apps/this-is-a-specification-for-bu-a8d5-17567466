import { Users, Calendar, MessageCircle, Star } from 'lucide-react'

const ProjectCard = ({ project }) => {
  const handleJoin = () => {
    alert(`Joined project: ${project.title}`)
  }

  const handleMessage = () => {
    alert(`Start conversation about: ${project.title}`)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'seeking_members':
        return 'text-accent bg-accent/10'
      case 'in_progress':
        return 'text-primary bg-primary/10'
      case 'completed':
        return 'text-green-600 bg-green-100'
      default:
        return 'text-text-secondary bg-text-secondary/10'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'seeking_members':
        return 'Seeking Members'
      case 'in_progress':
        return 'In Progress'
      case 'completed':
        return 'Completed'
      default:
        return status
    }
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 animate-slide-up">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={project.creator.avatar}
          alt={project.creator.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-semibold text-text-primary">
              {project.title}
            </h3>
            <span className={`px-2 py-1 rounded-sm text-xs font-medium ${getStatusColor(project.status)}`}>
              {getStatusText(project.status)}
            </span>
          </div>
          <p className="text-sm font-light text-text-secondary">
            by {project.creator.name}
          </p>
        </div>
      </div>

      <p className="text-base font-normal leading-relaxed text-text-primary mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1 mb-4">
        {project.requiredSkills.map((skill, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-sm font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm text-text-secondary">
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span>{project.members}/{project.maxMembers} members</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{project.createdAt}</span>
        </div>
      </div>

      <div className="flex gap-2">
        {project.status === 'seeking_members' ? (
          <button 
            onClick={handleJoin}
            className="btn-primary flex-1"
          >
            Join Project
          </button>
        ) : (
          <button 
            className="btn-secondary flex-1 opacity-60 cursor-not-allowed"
            disabled
          >
            Project Full
          </button>
        )}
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

export default ProjectCard
