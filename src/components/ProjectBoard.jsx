import { useState } from 'react'
import { Search, Users, Star, Calendar } from 'lucide-react'
import ProjectCard from './ProjectCard'

const ProjectBoard = () => {
  const [searchTerm, setSearchTerm] = useState('')
  
  const mockProjects = [
    {
      id: 1,
      title: 'Community Garden Website',
      description: 'Looking for a web developer to create a simple website for our neighborhood community garden. Need basic info pages and event calendar.',
      requiredSkills: ['Web Development', 'HTML/CSS', 'JavaScript'],
      status: 'seeking_members',
      members: 2,
      maxMembers: 4,
      creator: {
        name: 'Lisa Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face'
      },
      createdAt: '3 days ago'
    },
    {
      id: 2,
      title: 'Local Business Directory App',
      description: 'Creating a mobile app to showcase local businesses. Need UI/UX designer and React Native developer.',
      requiredSkills: ['UI/UX Design', 'React Native', 'Mobile Development'],
      status: 'seeking_members',
      members: 1,
      maxMembers: 3,
      creator: {
        name: 'James Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face'
      },
      createdAt: '1 week ago'
    },
    {
      id: 3,
      title: 'Neighborhood Newsletter',
      description: 'Monthly digital newsletter covering local events, news, and community highlights. Looking for writers and graphic designer.',
      requiredSkills: ['Content Writing', 'Graphic Design', 'Adobe Creative Suite'],
      status: 'in_progress',
      members: 3,
      maxMembers: 5,
      creator: {
        name: 'Amanda Foster',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b601?w=40&h=40&fit=crop&crop=face'
      },
      createdAt: '2 weeks ago'
    }
  ]

  const filteredProjects = mockProjects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.requiredSkills.some(skill => 
      skill.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  return (
    <div className="space-y-4 pb-20">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10 w-full"
        />
      </div>

      <div className="space-y-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-8">
          <div className="text-text-secondary text-sm">
            No projects found matching your search.
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectBoard
