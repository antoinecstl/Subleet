import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { BLOG_POSTS, getPostBySlug } from '@/lib/blog-posts'

export function generateStaticParams() {
  return BLOG_POSTS.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  const url = `https://subleet.com/blog/${post.slug}`

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.excerpt,
      siteName: 'Subleet',
      locale: 'fr_FR',
      images: ['/opengraph-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/opengraph-image.png'],
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  return (
    <article>
      <header className="prose-head">
        <h1>{post.title}</h1>
        <p className="note">{post.cat}, {post.date}, {post.readTime} de lecture</p>
      </header>
      <div className="prose">
        {post.content.map((section, index) => {
          switch (section.type) {
            case 'intro':
              return <p key={index} className="intro">{section.text}</p>
            case 'h2':
              return <h2 key={index}>{section.text}</h2>
            case 'ul':
              return <ul key={index}>{section.items?.map(item => <li key={item}>{item}</li>)}</ul>
            case 'quote':
              return <blockquote key={index}>{section.text}</blockquote>
            default:
              return <p key={index}>{section.text}</p>
          }
        })}
        <div className="end actions">
          <Link href="/contact" className="button">Parler de votre projet</Link>
          <Link href="/blog" className="link">Tous les articles</Link>
        </div>
      </div>
    </article>
  )
}
