import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../lib/contentful'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTag, faStar } from '@fortawesome/free-solid-svg-icons'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    fetchProducts()
      .then((items) => {
        if (!mounted) return
        // featured first
        items.sort((a, b) => (b.featured === true) - (a.featured === true))
        setProducts(items)
      })
      .catch((err) => console.error('Contentful error', err))
      .finally(() => setLoading(false))

    return () => (mounted = false)
  }, [])

  if (loading) return <section id="products" className="products">Memuat produk...</section>

  if (!loading && products.length === 0)
    return (
      <section id="products" className="products">
        <h2 className="section-title">Pilihan Minuman</h2>
        <p className="section-sub">Saat ini belum ada produk — coba lagi nanti.</p>
      </section>
    )

  return (
    <section id="products" className="products" aria-label="Daftar Produk">
      <h2 className="section-title">Pilihan Minuman</h2>
      <p className="section-sub">Pilih minuman khas Indonesia yang bikin rindu kampung halaman.</p>

      <div className="products__grid">
        {products.map((p) => (
          <article key={p.id} className={`product ${p.featured ? 'product--featured' : ''}`}>
            {p.featured && <div className="product__ribbon">Favorit</div>}
            {p.image && <img src={p.image} alt={p.name} className="product__img" />}
            <div className="product__body">
              <h3 className="product__title">{p.name}</h3>
              <p className="product__desc">{typeof p.description === 'string' ? p.description : ''}</p>
              <div className="product__meta">
                <span className="product__price"><span className="price-badge">Rp {p.price}</span></span>
                <span className="product__cat"><FontAwesomeIcon icon={faTag} /> {p.category}</span>
              </div>

              <a
                className="btn btn-primary btn-buy"
                href={`https://wa.me/6285220648892?text=${encodeURIComponent(`Halo Tukang Es, saya mau pesan: ${p.name} (Rp ${p.price})`)}`}
                rel="noopener noreferrer"
              >
                Beli via WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
