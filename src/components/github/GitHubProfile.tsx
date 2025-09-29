import Link from 'next/link'
import { MapPin, Users, Building, Calendar, ExternalLink } from 'lucide-react'

interface GitHubProfile {
  login: string
  name: string
  avatar_url: string
  bio: string
  location: string
  company: string
  blog: string
  public_repos: number
  followers: number
  following: number
  created_at: string
  html_url: string
}

interface GitHubProfileProps {
  profile?: GitHubProfile
  showStats?: boolean
}

// Mock profile data
const mockProfile: GitHubProfile = {
  login: 'shoaibzain',
  name: 'Shoaib Zain',
  avatar_url: 'https://github.com/shoaibzain.png',
  bio: 'Full-stack developer passionate about modern web technologies, React, Next.js, and creating beautiful user experiences.',
  location: 'Pakistan',
  company: 'G12 Project',
  blog: 'https://g12-project.vercel.app',
  public_repos: 25,
  followers: 150,
  following: 100,
  created_at: '2020-01-15T10:30:00Z',
  html_url: 'https://github.com/shoaibzain'
}

export default function GitHubProfile({ 
  profile = mockProfile, 
  showStats = true 
}: GitHubProfileProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long'
    })
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-8 py-12">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <img
                  className="h-32 w-32 rounded-full border-4 border-white shadow-lg"
                  src={profile.avatar_url}
                  alt={profile.name}
                />
                <div className="text-center sm:text-left">
                  <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
                  <p className="text-xl text-gray-300">@{profile.login}</p>
                  <Link
                    href={profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-x-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    View on GitHub
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-8 py-8">
              {/* Bio */}
              {profile.bio && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">About</h2>
                  <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
                </div>
              )}

              {/* Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {profile.location && (
                  <div className="flex items-center gap-x-3 text-gray-600">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <span>{profile.location}</span>
                  </div>
                )}
                {profile.company && (
                  <div className="flex items-center gap-x-3 text-gray-600">
                    <Building className="h-5 w-5 text-gray-400" />
                    <span>{profile.company}</span>
                  </div>
                )}
                <div className="flex items-center gap-x-3 text-gray-600">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <span>Joined {formatDate(profile.created_at)}</span>
                </div>
                {profile.blog && (
                  <div className="flex items-center gap-x-3 text-gray-600">
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                    <Link
                      href={profile.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 transition-colors"
                    >
                      Website
                    </Link>
                  </div>
                )}
              </div>

              {/* Stats */}
              {showStats && (
                <div className="border-t border-gray-200 pt-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">GitHub Stats</h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{profile.public_repos}</div>
                      <div className="text-sm text-gray-600">Repositories</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{profile.followers}</div>
                      <div className="text-sm text-gray-600">Followers</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{profile.following}</div>
                      <div className="text-sm text-gray-600">Following</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}