import SEOMeta from '../components/SEOMeta'
import { useState, useEffect, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { Helmet } from 'react-helmet-async'
import { X, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { PROJECTS } from '../data'
import { PROJECT_CARDS } from '../projectsData'
import './ProjectDetailPage.css'

// The Kangs side mirror: number bada = kinare ki patli patti, chhota = chaudi patti
const KANGS_STRIP_WIDTH = '667%'

export default function ProjectDetailPage({
  title,
  location,
  category,
  size,
  year,
  overview,
  overview2,
  heroImage,
  heroImageMobile,
  heroObjectPosition,
  images = [],
  onNavigate,
  onSelectProject,
}) {
  const heroImg = heroImage || images[0]
  // Mobile image: projectsData.ts ki image ko pehle priority
  // URL ke last part (jaise "col-supreet") se match karo, kyunki title page par alag ho sakta hai
  const slug = typeof window !== 'undefined' ? window.location.pathname.split('/').filter(Boolean).pop() : ''
  const cardProject =
    PROJECT_CARDS.find((p) => p.id === slug) ||
    PROJECT_CARDS.find((p) => p.title === title)
  const matchedProject =
    PROJECTS.find((p) => p.id === slug) ||
    PROJECTS.find((p) => p.title === title)
  const heroImgMobile =
    cardProject?.mobileHeroImage ||
    heroImageMobile ||
    matchedProject?.mobileHeroImage ||
    heroImg
  const galleryImages = images
  const pageTitle = `${title} | ${category || 'Project'} Project | Devra Architects`

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  // Screen kitni wide hai (width/height). 16:9 image ke liye >= 1.7 chahiye, warna normal cover chalega.
  const [isWideViewport, setIsWideViewport] = useState(window.innerWidth / window.innerHeight >= 1.7)
  // Agar mobile image load na ho to desktop image dikhao
  const [mobileFailed, setMobileFailed] = useState(false)

  // Page khulte hi (ya project badalte hi) hamesha top par
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
    setMobileFailed(false)
    setLightboxOpen(false)
  }, [title])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
      setIsWideViewport(window.innerWidth / window.innerHeight >= 1.7)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Lightbox khule to background scroll band
  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightboxOpen])

  // Keyboard: Esc band, arrows se next/prev
  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight')
        setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
      if (e.key === 'ArrowLeft')
        setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, galleryImages.length])

  const displayHeroImg = isMobile && !mobileFailed ? heroImgMobile : heroImg

  // FIX: Park Queen jaisi images desktop pe cut nahi honi chahiye, aur scroll bhi nahi karna padega.
  // projectsData.ts mein jis card pe heroShowFull: true hai, uska hero poori screen bharta hai:
  // beech mein asli image (poori height, building poori), dono side uski mirror copy.
  // Screen bahut tall/narrow ho (ratio < 1.7) to normal cover chalega.
  const useContainHero = !!cardProject?.heroShowFull && !isMobile && isWideViewport

  // The Kangs: poori image beech mein, side mein sirf kinare ke pedon ka mirror
  const useKangsHero = title === 'The Kangs' && !isMobile && isWideViewport

  // The Kangs gallery: sirf ek image, slider size mein
  const useKangsSingle = title === 'The Kangs' && galleryImages.length === 1
  const wideGallery = isWideViewport && !isMobile

  const openLightbox = (index) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }
  const closeLightbox = () => setLightboxOpen(false)
  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)

  const heroImgElement = (
    <img
      src={displayHeroImg}
      alt={title}
      className="proj-hero__img"
      style={heroObjectPosition ? { objectPosition: heroObjectPosition } : undefined}
      onError={() => {
        if (displayHeroImg !== heroImg) setMobileFailed(true)
      }}
      referrerPolicy="no-referrer"
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />
  )

  // The Kangs ke left/right side ka mirror hissa (hero aur gallery dono ke liye)
  const kangsSide = (side, src) => (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', transform: 'scaleX(-1)' }}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        decoding="async"
        style={{
          position: 'absolute',
          top: 0,
          [side]: 0,
          width: KANGS_STRIP_WIDTH,
          maxWidth: 'none',
          height: '100%',
        }}
      />
    </div>
  )

  return (
    <div className="proj-page">
      <Helmet>
        <link rel="preload" as="image" href={displayHeroImg} fetchpriority="high" />
      </Helmet>
      <SEOMeta
        title={pageTitle}
        description={overview}
        keywords={[category, location, title]}
        path={`project-${title.toLowerCase().replace(/\s+/g, '-')}`}
      />

      <section className="proj-hero">
        <div className="proj-hero__img-wrapper">
          {useKangsHero ? (
            <div style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden' }}>
              {kangsSide('left', displayHeroImg)}
              <img
                src={displayHeroImg}
                alt={title}
                fetchPriority="high"
                decoding="async"
                style={{ height: '100%', width: 'auto', maxWidth: 'none', flexShrink: 0 }}
              />
              {kangsSide('right', displayHeroImg)}
            </div>
          ) : useContainHero ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                background: '#000',
              }}
            >
              {/* Left mirror copy */}
              <img
                src={displayHeroImg}
                alt=""
                aria-hidden="true"
                decoding="async"
                style={{ height: '100%', width: 'auto', flexShrink: 0, transform: 'scaleX(-1)' }}
              />
              {/* Asli image — poori height, building poori dikhti hai */}
              <img
                src={displayHeroImg}
                alt={title}
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ height: '100%', width: 'auto', flexShrink: 0 }}
              />
              {/* Right mirror copy */}
              <img
                src={displayHeroImg}
                alt=""
                aria-hidden="true"
                decoding="async"
                style={{ height: '100%', width: 'auto', flexShrink: 0, transform: 'scaleX(-1)' }}
              />
            </div>
          ) : (
            heroImgElement
          )}
        </div>
        <div className="proj-hero__overlay" />
        <div className="proj-hero__title-wrap">
          <h1 className="proj-hero__title">{title}</h1>
          <span className="proj-hero__category">{category}</span>
        </div>
      </section>

      <section className="proj-meta-strip">
        <div className="proj-meta-strip__inner">
          {location && (
            <div className="proj-meta-strip__item">
              <span className="proj-meta-strip__label">Location</span>
              <span className="proj-meta-strip__value">{location}</span>
            </div>
          )}
          {size && (
            <div className="proj-meta-strip__item">
              <span className="proj-meta-strip__label">Project Size</span>
              <span className="proj-meta-strip__value">{size}</span>
            </div>
          )}
          {year && (
            <div className="proj-meta-strip__item">
              <span className="proj-meta-strip__label">Year</span>
              <span className="proj-meta-strip__value">{year}</span>
            </div>
          )}
          {category && (
            <div className="proj-meta-strip__item">
              <span className="proj-meta-strip__label">Category</span>
              <span className="proj-meta-strip__value">{category}</span>
            </div>
          )}
        </div>
      </section>

      <section className="proj-overview">
        <div className="proj-overview__inner">
          <div className="proj-overview__label-col">
            <span className="proj-overview__label">Overview</span>
          </div>
          <div className="proj-overview__text-col">
            <p className="proj-overview__text">{overview}</p>
            {overview2 && <p className="proj-overview__text proj-overview__text--mt">{overview2}</p>}
          </div>
        </div>
      </section>

      {useKangsSingle ? (
        <section
          onClick={() => openLightbox(0)}
          style={{
            display: 'flex',
            width: '100%',
            height: wideGallery ? 'calc(100svh - 80px)' : 'auto',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
        >
          {wideGallery && kangsSide('left', galleryImages[0])}
          <img
            src={galleryImages[0]}
            alt={`${title} image 1`}
            style={{
              display: 'block',
              width: wideGallery ? 'auto' : '100%',
              height: wideGallery ? '100%' : 'auto',
              maxWidth: 'none',
              flexShrink: 0,
            }}
          />
          {wideGallery && kangsSide('right', galleryImages[0])}
        </section>
      ) : (
        galleryImages.length > 1 && (
          <section className={`proj-gallery${galleryImages.length <= 2 ? ' proj-gallery--small' : ''}`}>
            {galleryImages.map((image, index) => (
              <div key={index} className="proj-gallery__cell" onClick={() => openLightbox(index)}>
                <img
                  src={image}
                  alt={`${title} image ${index + 1}`}
                  className="proj-gallery__img"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="proj-gallery__overlay">
                  <span className="proj-gallery__view-text">View Full Image</span>
                </div>
              </div>
            ))}
          </section>
        )
      )}

      {/* Lightbox: document.body mein portal, taaki koi parent usse cut na kare */}
      {lightboxOpen &&
        createPortal(
          <div className="proj-lightbox" onClick={closeLightbox}>
            <button className="proj-lightbox__close" onClick={closeLightbox} aria-label="Close">
              <X size={32} />
            </button>
            <button
              className="proj-lightbox__prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
            >
              <ChevronLeft size={40} />
            </button>
            <button
              className="proj-lightbox__next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
            >
              <ChevronRight size={40} />
            </button>
            <div className="proj-lightbox__content" onClick={(e) => e.stopPropagation()}>
              <img
                src={galleryImages[currentImageIndex]}
                alt={`${title} ${currentImageIndex + 1}`}
                className="proj-lightbox__img"
              />
              <div className="proj-lightbox__counter">
                {currentImageIndex + 1} / {galleryImages.length}
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Project Navigation - Next/Previous */}
      {(() => {
        // Projects page par jo filter chuna tha, usi category mein Previous/Next chale
        const activeCategory = sessionStorage.getItem('lastProjectCategory') || 'All'
        const categoryList = PROJECT_CARDS.filter((p) => p.category === activeCategory)
        // "All" ho, ya yeh project us category mein na ho, to poori list
        const list = categoryList.some((p) => p.id === cardProject?.id) ? categoryList : PROJECT_CARDS

        const currentIndex = list.findIndex((p) => p.id === cardProject?.id)
        if (currentIndex === -1) return null

        const total = list.length
        const prevProject = list[(currentIndex - 1 + total) % total]
        const nextProject = list[(currentIndex + 1) % total]

        const handleNavigateToProject = (id) => {
          if (onSelectProject) onSelectProject(id)
          if (onNavigate) {
            onNavigate(`project-${id}`)
          }
          window.scrollTo(0, 0)
        }

        return (
          <section className="py-16 border-t border-stone-200 bg-stone-100">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Previous Project */}
                <button
                  onClick={() => handleNavigateToProject(prevProject.id)}
                  className="group text-left cursor-pointer hover:bg-stone-50 p-6 border border-stone-200 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-500 font-mono font-bold mb-3">
                    <ArrowLeft className="w-3 h-3" />
                    Previous Project
                  </div>
                  <h3 className="font-serif text-xl text-stone-900 font-medium group-hover:text-stone-600 transition-colors">
                    {prevProject.title}
                  </h3>
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-mono mt-2">
                    {prevProject.category}
                  </p>
                </button>

                {/* Next Project */}
                <button
                  onClick={() => handleNavigateToProject(nextProject.id)}
                  className="group text-right cursor-pointer hover:bg-stone-50 p-6 border border-stone-200 transition-all duration-300"
                >
                  <div className="flex items-center justify-end gap-2 text-[10px] uppercase tracking-widest text-stone-500 font-mono font-bold mb-3">
                    Next Project
                    <ArrowRight className="w-3 h-3" />
                  </div>
                  <h3 className="font-serif text-xl text-stone-900 font-medium group-hover:text-stone-600 transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-[10px] text-stone-500 uppercase tracking-widest font-mono mt-2">
                    {nextProject.category}
                  </p>
                </button>
              </div>
            </div>
          </section>
        )
      })()}
    </div>
  )
}