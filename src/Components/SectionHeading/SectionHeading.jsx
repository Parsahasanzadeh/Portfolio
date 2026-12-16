import React from 'react'

export default function SectionHeading({ title }) {
  return (
    <div className="mt-20">
      <h1 className="text-3xl font-bold">
        <span className="text-mint">$ </span>
        {title}
      </h1>
    </div>
  )
}
