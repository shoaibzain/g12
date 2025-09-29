import Link from 'next/link'
import { Star, GitFork, ExternalLink } from 'lucide-react'

interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string
  updated_at: string
  topics: string[]
}

interface GitHubReposProps {
  repositories?: Repository[]
  username?: string
  showHeader?: boolean
}

// Mock data for demonstration
const mockRepositories: Repository[] = [
  {
    id: 1,
    name: 'g12',
    description: 'Modern Next.js website replacing WordPress - G12 Project with custom headers, footers, and LP separators',
    html_url: 'https://github.com/shoaibzain/g12',
    stargazers_count: 15,
    forks_count: 3,
    language: 'TypeScript',
    updated_at: '2025-09-29T12:00:00Z',
    topics: ['nextjs', 'react', 'typescript', 'tailwindcss', 'website']
  },
  {
    id: 2,
    name: 'frontend-components',
    description: 'Reusable React components library with TypeScript support',
    html_url: 'https://github.com/shoaibzain/frontend-components',
    stargazers_count: 42,
    forks_count: 8,
    language: 'JavaScript',
    updated_at: '2025-09-25T10:30:00Z',
    topics: ['react', 'components', 'ui', 'frontend']
  },
  {
    id: 3,
    name: 'web-portfolio',
    description: 'Personal portfolio website built with modern web technologies',
    html_url: 'https://github.com/shoaibzain/web-portfolio',
    stargazers_count: 28,
    forks_count: 5,
    language: 'TypeScript',
    updated_at: '2025-09-20T15:45:00Z',
    topics: ['portfolio', 'nextjs', 'vercel', 'responsive']
  }
]

const getLanguageColor = (language: string): string => {
  const colors: { [key: string]: string } = {
    TypeScript: 'bg-blue-500',
    JavaScript: 'bg-yellow-500',
    Python: 'bg-green-500',
    Java: 'bg-orange-500',
    'C++': 'bg-purple-500',
    CSS: 'bg-pink-500',
    HTML: 'bg-red-500',
  }
  return colors[language] || 'bg-gray-500'
}

export default function GitHubRepos({ 
  repositories = mockRepositories, 
  username = 'shoaibzain',
  showHeader = true 
}: GitHubReposProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {showHeader && (
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              GitHub Repositories
            </h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Explore our open source projects and contributions on GitHub
            </p>
            <div className="mt-6">
              <Link
                href={`https://github.com/${username}`}
                className="inline-flex items-center gap-x-2 rounded-md bg-gray-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                View Profile on GitHub
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {repositories.map((repo) => (
            <article
              key={repo.id}
              className="flex flex-col items-start justify-between border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center gap-x-4 text-xs w-full">
                <div className="flex items-center gap-x-2">
                  <div className={`h-2 w-2 rounded-full ${getLanguageColor(repo.language)}`}></div>
                  <span className="text-gray-500">{repo.language}</span>
                </div>
                <time dateTime={repo.updated_at} className="text-gray-500 ml-auto">
                  {formatDate(repo.updated_at)}
                </time>
              </div>
              
              <div className="group relative flex-1 w-full">
                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                  <Link href={repo.html_url} target="_blank" rel="noopener noreferrer">
                    <span className="absolute inset-0" />
                    {repo.name}
                  </Link>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                  {repo.description}
                </p>
                
                {repo.topics.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
                      >
                        {topic}
                      </span>
                    ))}
                    {repo.topics.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{repo.topics.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </div>
              
              <div className="relative mt-6 flex items-center justify-between w-full pt-4 border-t border-gray-100">
                <div className="flex items-center gap-x-4 text-sm text-gray-500">
                  <div className="flex items-center gap-x-1">
                    <Star className="h-4 w-4" />
                    <span>{repo.stargazers_count}</span>
                  </div>
                  <div className="flex items-center gap-x-1">
                    <GitFork className="h-4 w-4" />
                    <span>{repo.forks_count}</span>
                  </div>
                </div>
                <Link
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 flex items-center gap-x-1"
                >
                  View repo
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {repositories.length === 0 && (
          <div className="text-center mt-16">
            <p className="text-gray-500">No repositories found.</p>
          </div>
        )}
      </div>
    </div>
  )
}