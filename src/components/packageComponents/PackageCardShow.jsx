import { useState } from 'react'
import { packages } from '../../data/packagesData'
import PackageCard from './PackageCard'

export default function PackageCardShow() {
  const [openPackage, setOpenPackage] = useState(null)

  const handleToggle = (id) => {
    setOpenPackage((current) =>
      current === id ? null : id
    )
  }

  return (
    <section
      id="package-collections"
      className="relative bg-[#0B0F0E] py-20 md:py-28 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">

          <p className="text-[#C5A46D] text-[10px] tracking-[0.4em] uppercase mb-5">
            FIND YOUR PERFECT COLLECTION
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-[#F6EBD2] leading-tight">
            Packages Designed
            <span className="block italic text-[#C5A46D]">
              Around Your Story
            </span>
          </h2>

          <div className="w-20 h-[1px] bg-[#B99256] mx-auto my-7" />

          <p className="text-[#D8D0C1]/60 text-sm leading-7">
            From intimate celebrations to grand wedding festivities,
            choose a collection that beautifully captures every
            chapter of your celebration.
          </p>

        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-8 items-start md:items-stretch">

          {packages.map((item) => (
            <PackageCard
              key={item.id}
              packageData={item}
              isOpen={openPackage === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}

        </div>

      </div>
    </section>
  )
}
