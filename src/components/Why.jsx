import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faThumbsUp, faClock, faTruck, faAward } from '@fortawesome/free-solid-svg-icons'

export default function Why() {
  const wa = 'https://wa.me/6285220648892?text=' + encodeURIComponent('Halo Tukang Es, saya mau memesan!')
  return (
    <section className="why" aria-label="Kenapa pilih Tukang Es">
      <h2 className="section-title">Kenapa Pilih Tukang Es?</h2>
      <p className="section-sub">Rasakan kesegaran autentik yang dibuat dari bahan lokal, disiapkan segar setiap hari — sempurna untuk acara keluarga atau saat santai.</p>

      <div className="why__list">
        <div className="why__item">
          <div className="why__icon why__icon--accent"><FontAwesomeIcon icon={faAward} /></div>
          <div>
            <h3>Rasa Otentik</h3>
            <p>Resep turun-temurun yang membawa kenangan, dipadu dengan bahan lokal pilihan.</p>
          </div>
        </div>

        <div className="why__item">
          <div className="why__icon why__icon--green"><FontAwesomeIcon icon={faThumbsUp} /></div>
          <div>
            <h3>Bahan Pilihan</h3>
            <p>Bahan segar & alami — tanpa pengawet, penuh cita rasa.</p>
          </div>
        </div>

        <div className="why__item">
          <div className="why__icon why__icon--orange"><FontAwesomeIcon icon={faClock} /></div>
          <div>
            <h3>Siap Cepat</h3>
            <p>Disiapkan cepat dan rapi — cocok untuk pesan dadakan atau acara kecil.</p>
          </div>
        </div>

        <div className="why__item">
          <div className="why__icon why__icon--blue"><FontAwesomeIcon icon={faTruck} /></div>
          <div>
            <h3>Pengiriman Andal</h3>
            <p>Paket rapi dan sampai cepat — pelanggan puas adalah prioritas kami.</p>
          </div>
        </div>
      </div>

      <div className="why__cta">
        <a className="btn btn-primary" href={wa}>Pesan Sekarang lewat WhatsApp</a>
        <span className="why__note">Langsung chat & konfirmasi pesananmu.</span>
      </div>
    </section>
  )
}
