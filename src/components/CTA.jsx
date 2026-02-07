import React from 'react'

export default function CTA() {
  const wa = 'https://wa.me/6285220648892?text=' + encodeURIComponent('Halo Tukang Es, saya mau memesan sekarang!')
  return (
    <section className="cta" aria-label="Ajak bertindak">
      <div className="cta__inner">
        <h2>Siap menikmati kesegaran? ✅</h2>
        <p>Tekan tombol di bawah untuk memesan sekarang dan dapatkan es segar favoritmu — kami siap antar cepat.</p>
        <a className="btn btn-primary btn-cta btn-cta--pulse" href={wa}>Pesan Sekarang via WhatsApp</a>
      </div>
    </section>
  )
}
