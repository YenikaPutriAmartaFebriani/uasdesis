"use client";

import React, { useState } from 'react';
import { Header, Footer } from "utscopy";
import Card from "@/components/Card";
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme, colorfulTheme } from '@/lib/themes';

export default function Home() {
  const [currentThemeName, setCurrentThemeName] = useState('light');

  const themes = {
    light: lightTheme,
    dark: darkTheme,
    colorful: colorfulTheme
  };

  const currentTheme = themes[currentThemeName];

  const handleThemeChange = () => {
    const themeOrder = ['light', 'dark', 'colorful'];
    const currentIndex = themeOrder.indexOf(currentThemeName);
    const nextIndex = (currentIndex + 1) % themeOrder.length;
    setCurrentThemeName(themeOrder[nextIndex]);
  };

  // Determine header variant based on theme
  const getHeaderVariant = () => {
    if (currentThemeName === 'colorful') return 'gradient';
    // Use default typically, or 'center'/'color' if desired for others. 
    // sticking to 'default' for light/dark to keep it standard.
    return 'default';
  };

  return (
    <ThemeProvider theme={currentTheme}>
      <div className="layout" style={{
        background: currentThemeName === 'colorful'
          ? currentTheme.colors.gradient
          : currentTheme.colors.background,
        color: currentTheme.colors.text,
        minHeight: '100vh',
        transition: 'all 0.3s ease'
      }}>
        {/* Header - Using utscopy component */}
        <Header
          variant={getHeaderVariant()}
          fixed={true}
          logoSrc="https://i.ibb.co.com/bgpPThfF/opo2-removebg-preview.png"
          logoAlt="Handicraft Logo"
          navItems={['Beranda', 'Katalog', 'Produk', 'Testimoni']}
          currentTheme={currentThemeName}
          onThemeChange={handleThemeChange}
        />

        {/* Main Content Area */}
        <main className="main-content" style={{ marginLeft: 0 }}>
          <div className="content-container animate-fadeIn">

            {/* Welcome Section - Split Layout */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "60px",
              paddingTop: "40px",
              gap: "40px",
              flexWrap: "wrap"
            }}>
              <div style={{ flex: "1", minWidth: "300px", textAlign: "left" }}>
                <h1 style={{
                  fontSize: "2.5rem",
                  marginBottom: "16px",
                  fontWeight: "800",
                  color: currentTheme.colors.headerText
                }}>
                  Selamat Datang di Galeri Kerajinan Nusantara
                </h1>
                <p style={{
                  fontSize: "1.1rem",
                  lineHeight: "1.6",
                  color: currentThemeName === 'dark' ? '#cbd5e1' : '#374151'
                }}>
                  Temukan keindahan karya tangan anak bangsa yang penuh makna dan estetika.
                  Kami menghadirkan koleksi kerajinan tangan eksklusif untuk mempercantik hunian Anda
                  dan melestarikan budaya lokal dengan sentuhan modern.
                </p>
              </div>
              <div style={{ flex: "1", minWidth: "300px", display: "flex", justifyContent: "center" }}>
                <img
                  src="https://i.pinimg.com/1200x/94/98/ad/9498ad57bb15a1efe52d064da48d7e54.jpg"
                  alt="Nusantara Art"
                  style={{
                    width: "100%",
                    maxWidth: "400px",
                    borderRadius: "20px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                  }}
                />
              </div>
            </div>

            {/* Quality Values Section */}
            <div style={{ marginBottom: "60px" }}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                padding: "0 20px"
              }}>
                {[
                  { icon: '🌿', title: 'Bahan Alami', desc: '100% material ramah lingkungan dari alam Indonesia.' },
                  { icon: '✨', title: 'Kualitas Premium', desc: 'Dibuat dengan detail dan ketelitian tinggi oleh pengrajin ahli.' },
                  { icon: '🤲', title: 'Buatan Tangan', desc: 'Sentuhan personal dalam setiap produk yang kami ciptakan.' },
                  { icon: '🎁', title: 'Kado Spesial', desc: 'Pilihan sempurna untuk hadiah bagi orang tersayang.' }
                ].map((item, idx) => (
                  <div key={idx} className="quality-card" style={{
                    background: currentThemeName === 'dark' ? '#1e293b' : 'white',
                    borderColor: currentTheme.colors.border
                  }}>
                    <div className="quality-icon">{item.icon}</div>
                    <h3 style={{ color: currentTheme.colors.headerText }}>{item.title}</h3>
                    <p style={{ color: currentThemeName === 'dark' ? '#94a3b8' : '#4b5563' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <h2 style={{ color: currentTheme.colors.headerText, fontSize: "2rem", marginBottom: "8px" }}>Produk Unggulan Kami</h2>
              <p style={{ color: currentThemeName === 'dark' ? '#cbd5e1' : '#4b5563' }}>Kualitas terbaik untuk kepuasan Anda</p>
            </div>

            {/* Product Grid - Centered and Smaller */}
            <div className="product-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, 280px)",
              justifyContent: "center",
              gap: "24px",
              padding: "0 20px",
              marginBottom: "80px"
            }}>
              <Card
                variant="product"
                title="Lampu Hias Anyaman"
                content="Lampu meja dengan anyaman bambu alami, memberikan suasana hangat dan artistik."
                imageUrl="https://i.ibb.co.com/wGbQfP9/p1.jpg"
                badgeText="Baru"
                price="Rp 350.000"
              />
              <Card
                variant="product"
                title="Kursi Rotan Klasik"
                content="Kursi santai dari rotan pilihan dengan desain ergonomis dan tahan lama."
                imageUrl="https://i.ibb.co.com/wrJjTRRj/p2.jpg"
                badgeText="Terlaris"
                price="Rp 1.250.000"
              />
              <Card
                variant="product"
                title="Meja Kayu Jati"
                content="Meja samping dari kayu jati solid dengan finishing natural yang elegan."
                imageUrl="https://i.ibb.co.com/SXVjwT82/p3.jpg"
                price="Rp 850.000"
              />
              <Card
                variant="product"
                title="Vas Keramik Lukis"
                content="Vas bunga keramik dengan lukisan tangan motif batik yang indah."
                imageUrl="https://i.ibb.co.com/23Yb7MhW/p4.jpg"
                badgeText="Promo"
                price="Rp 275.000"
              />
              <Card
                variant="product"
                title="Hiasan Dinding Ukir"
                content="Ukiran kayu detail untuk dekorasi dinding yang memberikan kesan mewah."
                imageUrl="https://i.ibb.co.com/93yzV325/p5.jpg"
                price="Rp 450.000"
              />
              <Card
                variant="product"
                title="Jam Kayu Unik"
                content="Jam dinding dari potongan kayu alami dengan desain minimalis."
                imageUrl="https://i.ibb.co.com/Tqb5FhD5/p6.jpg"
                price="Rp 185.000"
              />
            </div>

            {/* Testimonials Section - Compact & Stars */}
            <div style={{ marginBottom: "60px" }}>
              <div style={{ textAlign: "center", marginBottom: "30px" }}>
                <h2 style={{ color: currentTheme.colors.headerText, fontSize: "2rem", marginBottom: "8px" }}>Apa Kata Mereka?</h2>
                <p style={{ color: currentThemeName === 'dark' ? '#cbd5e1' : '#4b5563' }}>Cerita kebahagiaan dari pelanggan setia kami</p>
              </div>

              <div className="product-grid compact-grid">

                {[
                  { name: "Juli Renata", role: "Designer Interior", text: "Produknya sangat unik dan berkualitas. Ruang tamu saya jadi lebih hidup dengan lampu anyaman ini!" },
                  { name: "Budi Santoso", role: "Kolektor Seni", text: "Pengiriman cepat dan packaging sangat aman. Kualitas barang melebihi ekspektasi saya untuk harga segini." },
                  { name: "Rina Wijaya", role: "Ibu Rumah Tangga", text: "Suka banget sama vas keramiknya. Motif batiknya detail dan halus. Pasti bakal order lagi di sini." },
                  { name: "Dewi Sartika", role: "Event Organizer", text: "Pelayanan ramah dan response cepat. Barang custom saya jadinya bagus banget. Terima kasih!" }
                ].map((item, idx) => (
                  <div key={idx} className="testimonial-card" style={{
                    background: 'white',
                    borderColor: currentTheme.colors.border
                  }}>
                    <div className="testimonial-name">{item.name}</div>
                    <div className="testimonial-role">{item.role}</div>
                    <div className="testimonial-stars">★★★★★</div>
                    <p className="testimonial-text">"{item.text}"</p>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </main>

        <Footer
          variant="social"
          brandName="UAS Design System"
          socials={['Instagram', 'X', 'Facebook']}
          links={['Beranda', 'Katalog', 'Produk', 'Testimoni']}
          year={2026}
        />
      </div>
    </ThemeProvider>
  );
}