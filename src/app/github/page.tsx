import GitHubProfile from '@/components/github/GitHubProfile'
import GitHubRepos from '@/components/github/GitHubRepos'
import LPSeparator from '@/components/ui/LPSeparator'

export default function GitHub() {
  return (
    <div className="bg-white">
      {/* GitHub Profile Section */}
      <GitHubProfile />
      
      {/* LP Separator */}
      <LPSeparator variant="wave" className="bg-gray-50" />
      
      {/* GitHub Repositories Section */}
      <GitHubRepos />
      
      {/* Final Separator */}
      <LPSeparator variant="gradient" />
    </div>
  )
}