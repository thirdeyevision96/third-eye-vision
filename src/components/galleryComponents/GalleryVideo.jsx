import { motion, useReducedMotion } from 'framer-motion'
import { Play, Youtube } from 'lucide-react'
import { useState } from 'react'

import Container from '../commonComponents/Container'

export default function GalleryVideo() {
  const reduceMotion = useReducedMotion()

  // Replace this URL with your selected YouTube video
  const videoUrl = 'https://www.youtube.com/watch?v=_oDWnQbmemE&list=PLXvZptxMNPyA&index=1'

  const [playing, setPlaying] = useState(false)

  // Supports standard YouTube watch URLs, Shorts, and youtu.be links
  const getYouTubeEmbedUrl = (url) => {
    try {
      const parsedUrl = new URL(url)
      const hostname = parsedUrl.hostname.replace(/^www\./, '')
      let videoId = ''

      if (hostname === 'youtu.be') {
        videoId = parsedUrl.pathname.slice(1).split('/')[0]
      } else if (
        hostname === 'youtube.com' ||
        hostname === 'm.youtube.com'
      ) {
        if (parsedUrl.pathname === '/watch') {
          videoId = parsedUrl.searchParams.get('v') || ''
        } else {
          const match = parsedUrl.pathname.match(
            /^\/(?:embed|shorts)\/([^/?]+)/
          )
          videoId = match?.[1] || ''
        }
      }

      if (!/^[\w-]{11}$/.test(videoId)) return ''

      return `https://www.youtube.com/embed/${videoId}`
    } catch {
      return ''
    }
  }

  const embedUrl = getYouTubeEmbedUrl(videoUrl)

  return (
    <section
      id="featured-film"
      className="relative overflow-hidden border-y border-gold-500/20 bg-ivory-100"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-gold-300/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cream-300/40 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,146,80,0.07),transparent_65%)]" />
      </div>

      <Container className="relative z-10 py-10 sm:py-20 lg:py-24">
        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold-600/60" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-gold-700 sm:text-[10px] text-gold-600">
              Behind Every Beautiful Story
            </span>

            <span className="h-px w-10 bg-gold-600/60" />
          </div>

          <h2 className="font-display text-4xl leading-tight tracking-[-0.03em] text-charcoal-950 sm:text-5xl lg:text-6xl">
            Stories in{' '}
            <span className="font-script text-gold-700">
              Motion
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-charcoal-700/75 sm:text-base">
            Every glance, every emotion, every little detail — beautifully
            brought to life through our lens. Experience the moments that
            make a story unforgettable.
          </p>
        </motion.div>

        {/* Video Frame */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto max-w-5xl"
        >
          {/* Decorative Frame */}
          <div className="relative rounded-sm border border-gold-600/30 bg-white/60 p-2 shadow-[0_20px_60px_rgba(40,30,15,0.10)] sm:p-3 md:p-4">
            <div className="pointer-events-none absolute left-0 top-0 h-12 w-12 border-l border-t border-gold-600 sm:h-16 sm:w-16" />

            <div className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 border-b border-r border-gold-600 sm:h-16 sm:w-16" />

            {/* Responsive 16:9 YouTube Player */}
            <div className="relative aspect-video overflow-hidden bg-charcoal-950">
              {embedUrl ? (
                playing ? (
                  <iframe
                    src={`${embedUrl}?autoplay=1&rel=0`}
                    title="Third Eye Vision wedding film"
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label="Play featured wedding film"
                    className="group absolute inset-0 flex h-full w-full items-center justify-center bg-charcoal-950 text-white"
                  >
                    {/* Preview Background */}
                    <img
                      src={`https://img.youtube.com/vi/${embedUrl.split('/').pop()}/maxresdefault.jpg`}
                      alt="Featured wedding film preview"
                      className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-65"
                      onError={(event) => {
                        event.currentTarget.onerror = null
                        event.currentTarget.src = `https://img.youtube.com/vi/${embedUrl.split('/').pop()}/hqdefault.jpg`
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/25" />

                    {/* Play Button */}
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-gold-500/90 text-white shadow-[0_0_0_10px_rgba(255,255,255,0.12)] transition duration-300 group-hover:scale-110 group-hover:bg-gold-600 sm:h-20 sm:w-20">
                      <Play
                        size={27}
                        fill="currentColor"
                        strokeWidth={1.5}
                        className="ml-1"
                      />
                    </span>

                    <span className="absolute bottom-5 left-5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/90 sm:bottom-7 sm:left-7">
                      <Youtube size={15} />
                      Watch Our Film
                    </span>
                  </button>
                )
              ) : (
                <div className="flex h-full items-center justify-center px-6 text-center text-sm text-white/70">
                  Add a valid YouTube video URL to display your film.
                </div>
              )}
            </div>
          </div>

          {/* Caption */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-charcoal-700/75">
              Third Eye Vision
              <span className="mx-2 text-gold-600">✦</span>
              Wedding Films & Cinematography
            </p>

            <p className="font-script text-lg text-gold-600">
              Every moment, a memory forever.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}