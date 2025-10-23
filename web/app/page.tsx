import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 pb-20 pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Where Faith Meets
              <span className="block text-primary-600">Purpose-Driven Love</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-700 sm:text-xl">
              Spiritually intelligent matchmaking for Christian singles seeking emotionally safe,
              deeply aligned relationships rooted in shared faith and values.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/auth/signup">
                <Button size="lg" className="px-8">
                  Begin Your Journey
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary-200 to-secondary-200 opacity-30"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How MatchPods Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              A guided journey to finding your God-centered partnership
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {/* Step 1 */}
              <div className="relative rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-primary-50 p-8 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-xl font-bold text-white">
                  1
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-gray-900">
                  Share Your Story
                </h3>
                <p className="text-gray-700">
                  Complete our thoughtful 44-question compatibility profile. We&apos;ll learn about your faith,
                  values, emotional patterns, and relationship goals.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-secondary-50 p-8 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary-600 text-xl font-bold text-white">
                  2
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-gray-900">
                  Meet Your Matches
                </h3>
                <p className="text-gray-700">
                  Our SoulMatch algorithm identifies highly compatible partners based on 6 pillars of compatibility,
                  including spiritual alignment and emotional safety.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-accent-50 p-8 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-600 text-xl font-bold text-white">
                  3
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-gray-900">
                  Connect in Pods
                </h3>
                <p className="text-gray-700">
                  Engage in 5 guided video conversations designed to build trust, spiritual intimacy,
                  and authentic connection before meeting in person.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built on Faith & Emotional Safety
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Every feature designed to honor God and protect your heart
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="font-semibold text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  </div>
                  Archetype-Based Matching
                </dt>
                <dd className="mt-2 text-gray-700">
                  Discover your unique archetype (Visionary, Nurturer, Anchor, etc.) and find partners whose
                  strengths complement yours.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="font-semibold text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                    </svg>
                  </div>
                  Safety Monitoring
                </dt>
                <dd className="mt-2 text-gray-700">
                  AI-powered content review and easy reporting tools ensure a respectful,
                  Christ-centered community.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="font-semibold text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                  </div>
                  Guided Conversation Prompts
                </dt>
                <dd className="mt-2 text-gray-700">
                  Each Pod session includes thoughtfully crafted questions that encourage vulnerability,
                  spiritual depth, and authentic connection.
                </dd>
              </div>

              <div className="relative pl-16">
                <dt className="font-semibold text-gray-900">
                  <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-600">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  Privacy-First Design
                </dt>
                <dd className="mt-2 text-gray-700">
                  Your data is protected by enterprise-grade security. You control what you share and when.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-700 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to find your God-centered partnership?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Join thousands of Christian singles building relationships rooted in faith,
              purpose, and emotional safety.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/auth/signup">
                <Button size="lg" variant="secondary" className="bg-white text-primary-700 hover:bg-gray-100">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400">
            © 2025 MatchPods. Built with faith, designed for connection.
          </p>
        </div>
      </footer>
    </div>
  )
}
