import { useState } from 'react'

function Accordion({ title, steps }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="accordion-item">
      <button
        type="button"
        className="accordion-trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        {title} {open ? '▲' : '▼'}
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        <ol>
          {steps.map((step) => (
            <li key={`${step.urutan}-${step.deskripsi}`}>{step.deskripsi}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default Accordion
