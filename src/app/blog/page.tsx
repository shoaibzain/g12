import Link from 'next/link'

const posts = [
  {
    id: 1,
    title: 'Migrating from WordPress to Next.js',
    href: '#',
    description:
      'Learn about our journey transitioning from WordPress to Next.js and the benefits we discovered along the way.',
    date: 'Mar 16, 2024',
    datetime: '2024-03-16',
    category: { title: 'Technology', href: '#' },
    author: {
      name: 'Development Team',
      role: 'Web Developers',
      href: '#',
      imageUrl: '/placeholder-avatar.jpg',
    },
  },
  {
    id: 2,
    title: 'Building Modern Web Applications',
    href: '#',
    description:
      'Explore the latest trends and best practices in modern web development with React and Next.js.',
    date: 'Mar 10, 2024',
    datetime: '2024-03-10',
    category: { title: 'Development', href: '#' },
    author: {
      name: 'Development Team',
      role: 'Web Developers',
      href: '#',
      imageUrl: '/placeholder-avatar.jpg',
    },
  },
  {
    id: 3,
    title: 'Performance Optimization Techniques',
    href: '#',
    description:
      'Discover how to optimize your Next.js applications for better performance and user experience.',
    date: 'Mar 5, 2024',
    datetime: '2024-03-05',
    category: { title: 'Performance', href: '#' },
    author: {
      name: 'Development Team',
      role: 'Web Developers',
      href: '#',
      imageUrl: '/placeholder-avatar.jpg',
    },
  },
]

export default function Blog() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">From the blog</h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Learn about our latest updates, technical insights, and web development best practices.
          </p>
          <div className="mt-10 space-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16">
            {posts.map((post) => (
              <article key={post.id} className="flex max-w-xl flex-col items-start justify-between">
                <div className="flex items-center gap-x-4 text-xs">
                  <time dateTime={post.datetime} className="text-gray-500">
                    {post.date}
                  </time>
                  <Link
                    href={post.category.href}
                    className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                  >
                    {post.category.title}
                  </Link>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <Link href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{post.description}</p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {post.author.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-gray-900">
                      <Link href={post.author.href}>
                        <span className="absolute inset-0" />
                        {post.author.name}
                      </Link>
                    </p>
                    <p className="text-gray-600">{post.author.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}