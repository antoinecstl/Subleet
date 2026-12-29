import type { Metadata } from 'next'
import Link from 'next/link'
import { BLOG_POSTS } from '@/lib/blog-posts'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Nos notes sur la conception de produits, l’IA appliquée et l’automatisation.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  return (
    <>
      <header className="page-head">
        <h1>Ce que nous apprenons en construisant.</h1>
        <p className="lead soft">Des notes sur la conception de produits, l’IA et l’automatisation.</p>
      </header>
      <section style={{ padding: '0 var(--edge) clamp(64px, 8vw, 120px)' }}>
        <ul className="rows" style={{ marginTop: 0 }}>
          {BLOG_POSTS.map(post => (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`} className="row">
                <div>
                  <h2>{post.title}</h2>
                  <p className="note">{post.cat}, {post.date}, {post.readTime} de lecture</p>
                </div>
                <p className="soft">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
