import React from 'react'
import Hero from './components/Hero'
import Why from './components/Why'
import ProductList from './components/ProductList'
import CTA from './components/CTA'
import SocialProof from './components/SocialProof'

export default function App() {
  return (
    <div className="app">
      <header className="site-header site-header--hero" role="banner">
        <div className="site-header__inner">
          <img
            src="https://images.ctfassets.net/5m7sajx2m0mo/4Kai67ho764LohEW3W1eIZ/fd331b217e94df9643e8a156058ebdcd/Header.png"
            alt="Tukang Es header"
            className="site-header__img"
          />

          <div className="site-header__tag">
            <h1>Tukang Es</h1>
            <p>Segarnya minuman khas Indonesia — nikmati rasa Nusantara yang menyegarkan.</p>
            <a className="btn btn-outline btn-header" href="#products">Lihat Produk</a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Why />
        <ProductList />
        <CTA />
        <SocialProof />
      </main>

      <footer className="footer">© {new Date().getFullYear()} Tukang Es — Pesan via WhatsApp</footer>
    </div>
  )
}
