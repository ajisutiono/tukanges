import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLeaf, faShoppingCart } from '@fortawesome/free-solid-svg-icons'

export default function Hero() {
  const whatsapp = 'https://wa.me/6285220648892?text=' + encodeURIComponent('Halo Tukang Es, saya mau memesan!')

  return (
    <section className="hero" aria-label="Hero">
      <div className="hero__bg" aria-hidden></div>
      <div className="hero__content">
        <h1 className="hero__title">Tukang Es — <span className="highlight">Segarnya Minuman Khas Indonesia</span></h1>
        <p className="hero__subtitle">
          Minuman tradisional dan modern, dibuat dari bahan lokal pilihan. Setiap tegukan membawa kenangan manis Nusantara — dibuat segar setiap hari.
        </p>

        <div className="hero__actions">
          <a className="btn btn-primary btn-cta--pulse" href={whatsapp}>Beli Sekarang <FontAwesomeIcon icon={faShoppingCart} /></a>
          <a className="btn btn-outline" href="#products">Lihat Best Seller</a>
        </div>

        <ul className="hero__bullets">
          <li><FontAwesomeIcon icon={faLeaf} /> Bahan alami & resep tradisional</li>
          <li><FontAwesomeIcon icon={faLeaf} /> Siap antar & kemasan rapi</li>
        </ul>
      </div>
    </section>
  )
}
