import { Camera, ShieldCheck, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const informationCards = [
  {
    number: '01',
    icon: Camera,
    title: 'Deliverables',
    subtitle: 'EVERY MOMENT, BEAUTIFULLY PRESERVED',

    description:
      'Your wedding story deserves to be remembered in every detail. Explore what you receive through our photography and filmmaking collections, from professionally edited photographs and cinematic wedding films to beautifully designed wedding albums.',

    highlights: [
      'Professionally edited photographs',
      'Cinematic wedding films and teasers',
      'Premium wedding albums',
      'Digital delivery of final memories',
    ],

    button: 'Explore Deliverables',
    link: '/deliverables',
  },

  {
    number: '02',
    icon: ShieldCheck,
    title: 'Policies',
    subtitle: 'CLEAR TERMS, A SMOOTH EXPERIENCE',

    description:
      'We believe every celebration should begin with clarity and confidence. Read our booking, payment, delivery, early-access, 4K upgrade and re-edit policies before confirming your photography and filmmaking collection.',

    highlights: [
      'Booking confirmation and advance payment',
      'Payment schedule and conditions',
      'Delivery timeline and early delivery',
      '4K upgrade and re-edit policy',
    ],

    button: 'Explore Policies',
    link: '/policy',
  },
]

export default function PackageTerms() {
  return (
    <section className="relative bg-[#F6EBD2] py-20 md:py-28 overflow-hidden">

      {/* Decorative Border */}
      <div className="absolute inset-4 md:inset-8 border border-[#B99256]/25 pointer-events-none" />

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#B99256]/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#B99256]/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-7 md:px-12">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">

          <p className="text-[#92703C] text-[10px] tracking-[0.4em] uppercase mb-5">
            EVERYTHING YOU NEED TO KNOW
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-[#171B18]">
            Beyond the
            <span className="italic text-[#A7834C]"> Packages</span>
          </h2>

          <div className="w-20 h-[1px] bg-[#B99256] mx-auto my-7" />

          <p className="text-[#454239]/70 text-sm leading-7">
            Discover what is included in your wedding collection
            and understand our policies for a seamless experience
            with THIRD EYE VISION.
          </p>

        </div>

        {/* Two Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-10">

          {informationCards.map((item, index) => {
            // const Icon = item.icon

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="relative flex flex-col h-full p-7 md:p-10 bg-[#EFE1C2] border border-[#B99256]/30 hover:border-[#A7834C] transition-all duration-500 group"
              >

                {/* Card Content */}
                <div className="flex-1">

                  <p className="text-[#92703C] text-[9px] tracking-[0.3em] uppercase mb-3">
                    {item.subtitle}
                  </p>

                  <h3 className="font-serif text-3xl md:text-4xl text-[#171B18] mb-5">
                    {item.title}
                  </h3>

                  <p className="text-[#454239]/75 text-sm leading-8 mb-7">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-4 mb-9">

                    {item.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-xs text-[#454239]/80"
                      >
                        <span className="text-[#A7834C] mt-0.5">
                          ✦
                        </span>

                        {highlight}
                      </li>
                    ))}

                  </ul>

                </div>

                {/* Explore More */}
                <Link
                  to={item.link}
                  className="flex items-center justify-between gap-4 px-6 py-4 bg-[#0B0F0E] text-[#F6EBD2] border border-[#B99256]/50 text-[10px] tracking-[0.2em] uppercase hover:bg-[#B99256] hover:text-[#0B0F0E] transition-all duration-500"
                >
                  <span>{item.button}</span>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                {/* Bottom Decorative Line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#B99256] group-hover:w-full transition-all duration-700" />

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}
