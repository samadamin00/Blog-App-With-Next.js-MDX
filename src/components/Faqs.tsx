'use client'
import { faqs } from '@/appData/faqs'
import { ChevronDown } from 'lucide-react'
import React, { useState } from 'react'

interface Item {
  title: string
  content: string
}

interface FaqProps {
  items: Item[]
}

const Faqs: React.FC<FaqProps> = ({ items = faqs }) => {
  const [activeIndex, setActiveIndex] = useState<number[]>([])

  const toggleAccordion = (index: number) => {
    setActiveIndex((prevActiveIndex) => {
      const indexExists = prevActiveIndex.includes(index)

      if (indexExists) {
        return prevActiveIndex.filter((activeIdx) => activeIdx !== index)
      }

      return [...prevActiveIndex, index]
    })
  }

  return (
    <section className="mx-auto max-w-4xl px-3">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold">F.A.Q</h1>
        <p className="text-lg font-semibold text-gray-600">
          Questions on your mind? We've got the answers you need.
        </p>
      </div>
      {items.map((item, index) => (
        <div key={index} className="mb-3 rounded-2xl border border-gray-300 p-4 hover:bg-slate-50">
          <button
            onClick={() => toggleAccordion(index)}
            className="flex w-full cursor-pointer items-center justify-between focus:outline-hidden"
          >
            <h4 className="flex-1 text-left text-lg font-semibold">{item.title}</h4>
            <ChevronDown
              className={`h-6 w-6 transition-transform ${
                activeIndex.includes(index) ? 'rotate-180 transform' : ''
              }`}
            />
          </button>

          <div
            className={`${activeIndex.includes(index) ? 'mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]'} grid transition-all duration-200`}
          >
            <p className="overflow-hidden text-base">{item.content}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Faqs