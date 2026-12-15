import Link from 'next/link'
import { labels } from '@/lib/constants'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 p-8 text-center">
      <h1 className="display text-8xl text-acid">{labels.missing}</h1>
      <h2 className="display text-3xl">{labels.lost}</h2>
      <p className="max-w-md text-muted">{labels.missingPage}</p>
      <Link href="/" className="profile-link sky lit">
        {labels.home}
      </Link>
    </main>
  )
}
