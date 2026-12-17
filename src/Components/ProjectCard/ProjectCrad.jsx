import React from 'react'

export default function ProjectCrad() {
  return (
    <div className="m-4 box-border w-full rounded-2xl border border-line bg-card p-6">
      <div className="mb-6 flex h-37.5 items-center justify-center overflow-hidden rounded-xl border border-line">
        <img src="./src/assets/images/testimg.jpg" alt="[screenshots]" />
      </div>
      <h2 className="mb-6 text-xl font-bold">Project title</h2>
      <p className="mb-4 text-[16px] text-ink">
        <span>[Project Type]</span> A short description of project.
      </p>
      <div className="mb-4 text-[14px] text-mint">
        <span className="me-4">Tech 1</span>
        <span className="me-4">Tech 2</span>
        <span className="me-4">Tech 3</span>
      </div>
      <div className="text-[16px] font-bold text-accent">
        <a href="#" className="me-4">
          demo
        </a>
        <a href="#" className="me-4">
          code
        </a>
      </div>
    </div>
  )
}
