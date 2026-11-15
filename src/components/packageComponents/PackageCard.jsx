import {
  Check,
  ArrowUpRight,
  Camera,
  ChevronDown,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import allImages from '../../data/allImages'

export default function PackageCard({
  packageData,
  isOpen,
  onToggle,
}) {
  if (!packageData) return null

  const {
    number,
    name,
    category,
    coverage,
    price,
    image,
    description,
    features = [],
    extras = [],
    featured,
  } = packageData

  return (
    <motion.div
      layout
      className={`relative bg-[#111513] border ${
        featured
          ? 'border-[#C5A46D]'
          : 'border-[#B99256]/30'
      } transition-colors duration-500 group`}
    >
      {/* MOBILE COLLAPSED HEADER */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="md:hidden w-full flex items-center justify-between gap-3 p-5 text-left"
      >
        <div className="flex items-center gap-4 min-w-0">

          <div className="min-w-0">
            <p className="text-[#F6EBD2] text-xs tracking-[0.15em] uppercase font-medium">
              {name}
            </p>

            <span className=" bottom-5 left-6 text-[#F6EBD2] text-[10px] tracking-[0.2em] uppercase">
              {coverage}
            </span>

            <p className="text-[#C5A46D] text-sm mt-1 ">
              {price}
            </p>
          </div>
        </div>

        <ChevronDown
          size={20}
          className={`text-[#C5A46D] shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* DESKTOP CONTENT: ALWAYS VISIBLE */}
      <div className="hidden md:flex md:flex-col h-full">

        <CardContent
          packageData={packageData}
          image={image}
          name={name}
          number={number}
          category={category}
          coverage={coverage}
          price={price}
          description={description}
          features={features}
          extras={extras}
        />

      </div>

      {/* MOBILE CONTENT: ENTIRE CARD EXPANDS */}
      <div className="md:hidden">
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="mobile-card-content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.4 },
                opacity: { duration: 0.25 },
              }}
              className="overflow-hidden"
            >
              <CardContent
                packageData={packageData}
                image={image}
                name={name}
                number={number}
                category={category}
                coverage={coverage}
                price={price}
                description={description}
                features={features}
                extras={extras}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </motion.div>
  )
}

function CardContent({
  image,
  name,
  number,
  category,
  coverage,
  price,
  description,
  features,
  extras,
}) {

  const enquiryWhatsAppNumber = '917985584334' // Replace with your WhatsApp number

const enquiryWhatsAppMessage = `
Hello THIRD EYE VISION!

I am interested in booking the following wedding photography package.

━━━━━━━━━━━━━━━
PACKAGE DETAILS
━━━━━━━━━━━━━━━

Package: ${name}
Category: ${category}
Coverage: ${coverage}
Price: ${price}


PACKAGE INCLUDES:
${features.map((item, index) => `${index + 1}. ${item}`).join('\n')}

SPECIAL ADDITIONS:
${extras.length > 0
    ? extras.map((item, index) => `${index + 1}. ${item}`).join('\n')
    : 'None'}

━━━━━━━━━━━━━━━━━━

Please share more details about availability, booking procedure and payment.

Thank you!
`

const enquiryWhatsAppLink = `https://wa.me/${enquiryWhatsAppNumber}?text=${encodeURIComponent(enquiryWhatsAppMessage)}`

  return (
    <div className="flex flex-col cursor-pointer">

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image || allImages.defaultImages.defaultImage}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = allImages.defaultImages.defaultImage
          }}
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#111513] via-transparent to-black/20" />

        <span className="absolute top-5 left-5 text-[#D4B77F] font-serif text-4xl">
          {number}
        </span>

        
      </div>

      {/* Details */}
      <div className="p-6 md:p-8">

        <p className="text-[#C5A46D] text-[9px] tracking-[0.3em] uppercase mb-3">
          {category}
        </p>

        <h2 className="font-serif text-2xl md:text-3xl text-[#F6EBD2] mb-2">
          {name}
        </h2>

        <h2 className="mb-5 left-6 text-[#F6EBD2] text-[12px] tracking-[0.1em] uppercase">
          {coverage}
        </h2>

        <p className="text-[#D8D0C1]/65 text-xs leading-7 mb-6">
          {description}
        </p>

        {/* Price */}
        <div className="py-5 border-y border-[#B99256]/25 mb-7">
          <p className="text-[#D8D0C1]/50 text-[9px] tracking-[0.3em] uppercase mb-2">
            Collection Investment
          </p>

          <span className="font-serif text-4xl text-[#C5A46D]">
            {price}
          </span>
        </div>

        {/* Features */}
        <div className="mb-7">
          <h3 className="text-[#F6EBD2] text-[10px] tracking-[0.25em] uppercase mb-5 flex items-center gap-3">
            <Camera size={15} className="text-[#C5A46D]" />
            Package Includes
          </h3>

          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-xs text-[#D8D0C1]/75 leading-5"
              >
                <Check
                  size={14}
                  className="text-[#C5A46D] shrink-0 mt-0.5"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Extras */}
        {extras.length > 0 && (
          <div className="mb-8 pt-6 border-t border-[#B99256]/20">
            <h3 className="text-[#C5A46D] text-[9px] tracking-[0.25em] uppercase mb-4">
              Special Additions
            </h3>

            <ul className="space-y-3">
              {extras.map((extra, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-xs text-[#D8D0C1]/65 leading-5"
                >
                  <span className="text-[#C5A46D]">✦</span>
                  {extra}
                </li>
              ))}
            </ul>
          </div>
        )}

        <a
          href={enquiryWhatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 px-4 py-4 border border-[#B99256]/60 text-[#F6EBD2] text-[10px] tracking-[0.2em] uppercase hover:bg-[#C5A46D] hover:text-[#0B0F0E] transition-all duration-500"
        >
          <span>Enquire About This Package</span>

          <ArrowUpRight size={17} />
        </a>


        

      </div>
    </div>
  )
}
