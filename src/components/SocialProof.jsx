import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'

const testimonials = [
  { id: 1, name: 'Rina, Jakarta', text: 'Rasa esnya otentik banget, bikin kangen kampung!', rating: 5 },
  { id: 2, name: 'Anton, Bandung', text: 'Cepat sampai, kemasannya rapi. Anak-anak suka!', rating: 5 }
]

export default function SocialProof() {
  return (
    <section className="social" aria-label="Ulasan Pelanggan">
      <h2 className="section-title">Suara Pelanggan</h2>
      <div className="social__list">
        {testimonials.map((t) => (
          <blockquote key={t.id} className="testimonial">
            <div className="testimonial__meta">
              <div className="stars">{Array.from({ length: t.rating }).map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} />
              ))}</div>
              <cite>— {t.name}</cite>
            </div>
            <p>“{t.text}”</p>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
