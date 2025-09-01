import { useState } from 'react'
import Header from './Header'
import TabNavigation from './TabNavigation'
import GigFeed from './GigFeed'
import ProjectBoard from './ProjectBoard'
import Profile from './Profile'
import PostGig from './PostGig'

const AppShell = () => {
  const [activeTab, setActiveTab] = useState('gigs')
  const [showPostGig, setShowPostGig] = useState(false)

  const renderContent = () => {
    if (showPostGig) {
      return <PostGig onClose={() => setShowPostGig(false)} />
    }

    switch (activeTab) {
      case 'gigs':
        return <GigFeed />
      case 'projects':
        return <ProjectBoard />
      case 'profile':
        return <Profile />
      default:
        return <GigFeed />
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <div className="max-w-sm mx-auto w-full px-4 py-6">
        <Header onPostGig={() => setShowPostGig(true)} />
        
        <main className="flex-1 mt-6 animate-fade-in">
          {renderContent()}
        </main>
        
        {!showPostGig && (
          <TabNavigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />
        )}
      </div>
    </div>
  )
}

export default AppShell
