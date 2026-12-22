/* eslint-disable @next/next/no-img-element */
'use client'

import MenuBar from '@/components/MenueBar'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
//######################## ASSETS  #############################################
import GlobalSearch from '@/blocks/HomePage/GlobalSearch/Component'
import iconEmail from '../assets/images/HomePage-Images/Icons/mobile-Header-Email.svg'
import iconEvents from '../assets/images/HomePage-Images/Icons/mobile-Header-Events.svg'
import iconHamburger from '../assets/images/HomePage-Images/Icons/mobile-Header-Hamburger.svg'
import iconSearch from '../assets/images/HomePage-Images/Icons/mobile-Header-Search.svg'
//######################## TYPES  #############################################
import { HeaderClientProps, DrawerItem, MenuItem } from '@/models/Header'
import Image from 'next/image'
import Slider from 'react-slick'
import PageTranslator from '@/components/PageTranslator/PageTranslator'

//######################## SLIDER & ANIMATION CONFIG ###########################
const sliderSettings = {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: false,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 850,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
}

const slideInFromLeft = {
  hidden: {
    opacity: 0,
    x: -200,
    scale: 0.95,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    x: -100,
    scale: 0.95,
    filter: 'blur(4px)',
    transition: {
      duration: 0.4,
      ease: 'easeInOut',
    },
  },
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  //##################### STATE  ##############################################
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [activeMenu, setActiveMenu] = useState<MenuItem | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuBar, setMenuBar] = useState(false)
  const [searchForm, setSearchForm] = useState(false)
  const router = useRouter()
  const [drawerMenuItems, setDrawerMenuItems] = useState<DrawerItem[]>([])
  const [draweLogo, setDraweLogo] = useState<any>(null)
  const [socialLinks, setSocialLinks] = useState<any>([])
  const [pointCast, setPointCast] = useState<any>(null)

  //##################### TIMEOUT  ############################################
  let menuTimeout: NodeJS.Timeout

  //##################### INITIALIZATION #######################################

  const handleGalleryClick = (rawLink?: string) => {
  if (!rawLink) return

  const trimmed = rawLink.trim()
  const isExternal = /^https?:\/\//i.test(trimmed)

  setActiveMenu(null)

  if (isExternal) {
    window.open(trimmed, '_blank', 'noopener,noreferrer')
    return
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  if (activeMenu?.link) {
    sessionStorage.setItem('parentSlug', activeMenu.link)
  }
  router.push(normalizedPath)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}


  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setMenuItems(
          (data?.navItems || []).map((item: any) => ({
            label: item.link.label,
            link: item.link.reference?.value?.slug
              ? `/${item.link.reference.value.slug}`
              : item.link.url || '#',
            content: Array.isArray(item?.link?.content)
              ? item.link.content.filter((block: any) => block.title && block.desc && block.link)
              : [],
            gallery: Array.isArray(item?.link?.gallery)
              ? item.link.gallery.map((g: any) => ({
                  url: g.image?.url ?? `/media/${g.image?.filename}`,
                  alt: g.caption || 'Gallery Image',
                  link: g.link?.trim() || '',
                }))
              : [],
            contentImage: item?.link?.contentImage
              ? {
                  filename: item.link.contentImage.filename,
                  mimeType: item.link.contentImage.mimeType,
                  url: `/media/${item.link.contentImage.filename}`,
                }
              : undefined,
          })),
        )
        setDraweLogo(data?.logo)
        setDrawerMenuItems(data?.drawerMenu || [])
        setSocialLinks(data?.socialLinks || [])
      } catch (error) {
        console.error('Failed to fetch menu items', error)
      }
    }

    fetchMenuItems()
    setPointCast(data?.pointCast || null)
  }, [data])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  //############################# HELPER FUNCTIONS ###############################
  const handleMenuEnter = (item: MenuItem) => {
    clearTimeout(menuTimeout)
    setActiveMenu(item)
  }

  const handleMenuLeave = () => {
    menuTimeout = setTimeout(() => {
      setActiveMenu(null)
    }, 200)
  }

  const handleScrollToSearchForm = () => {
    const element = document.getElementById('SearchForm')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  //################# STICKY LOGIC ###################

  const [footerReached, setFooterReached] = useState(false)

  useEffect(() => {
    const handleFooterScroll = () => {
      const footer = document.querySelector('footer')

      if (!footer) return

      const footerTop = footer.getBoundingClientRect().top
      const windowHeight = window.innerHeight

      setFooterReached(footerTop <= windowHeight)
    }

    window.addEventListener('scroll', handleFooterScroll)

    return () => window.removeEventListener('scroll', handleFooterScroll)
  }, [])

  //#################### RENDER UI#################################################

  const pathname = usePathname()

  useEffect(() => {
    const body = document.body

    // Remove old classes
    body.classList.remove('Megamenunav', 'HomePageStyle')

    // Common class for all pages
    body.classList.add('Megamenunav')

    // Home page only
    if (pathname === '/') {
      body.classList.add('HomePageStyle')
    }
  }, [pathname])

  return (
    <div className="mainMegamenuContainers">
      <header className={`mainMegamenuContainer ${scrolled ? 'scrolled' : ''}`}>
        {/*#################### DESKTOP MENUE NAVBAR ########################### */}
        <nav className="Megamenunav" onMouseLeave={handleMenuLeave}>
          <div className={`Megamenutop-bar ${activeMenu ? 'activeStateMegamenu' : ''}`}>
            <Link href="/" aria-label="Home" className="z-[10]">
              {data?.logo && typeof data.logo === 'object' && 'filename' in data.logo && (
                <Image
                  src={`/media/${data.logo.filename}`}
                  alt={data.logo.alt || 'Site Logo'}
                  className="Megamenulogo"
                  width={150}
                  height={60}
                />
              )}
            </Link>

            <div className="Megamenumenuicon md:hidden">
              <button
                className="Megamenumenuicon md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? '✖' : '☰'}
              </button>
            </div>

            <ul className="Megamenumenudesktop">
              {menuItems.map((item, i) => (
                <li
                  key={i}
                  className={`Megamenumenuitem ${
                    activeMenu?.label === item.label ? 'activeMegamenuSection' : ''
                  }`}
                  onMouseEnter={() => handleMenuEnter(item)}
                  onClick={() => {
                    if (item.link && item.link !== '#') {
                      router.push(item.link)
                      setActiveMenu(null)
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <span>
                    {item.label} <p className="navitemsArrowpart"></p>
                  </span>
                </li>
              ))}
            </ul>

            {/* 
            <div className="flex items-center gap-3 shrink-0">
              <PageTranslator />
              <div
                style={{ cursor: 'pointer' }}
                className="Megamenulogo1 hidden md:block whitespace-nowrap shrink-0"
                onClick={() => setMenuBar(true)}
              >
                MENU
              </div>

            </div> */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="mr-6 md:mr-8">
                <PageTranslator />
              </div>
              <div
                style={{ cursor: 'pointer' }}
                className="Megamenulogo1 hidden md:block whitespace-nowrap shrink-0"
                onClick={() => setMenuBar(true)}
              >
                MENU
              </div>
            </div>
          </div>
          {/*#################### HOVER MENUE  #################################### */}

          <AnimatePresence mode="wait">
            {activeMenu && (
              <motion.div
                key={activeMenu.label}
                className="Newmegamenu hidden md:block show"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <motion.div
                  className="megamenuMainContainer"
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{
                    hidden: {},
                    show: {
                      transition: {
                        staggerChildren: 0.07,
                        delayChildren: 0.1,
                      },
                    },
                  }}
                >
                  <div className="Newmegamenuinner">
                    {activeMenu.content.map((block, index) => (
                      <motion.div
                        key={index}
                        className="mega-link-wrapper"
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          show: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        onClick={() => {
                          const linkPath = block.link.startsWith('/')
                            ? block.link
                            : `/${block.link}`

                          if (activeMenu?.link) {
                            sessionStorage.setItem('parentSlug', activeMenu.link)
                          }

                          router.push(linkPath)
                          setActiveMenu(null)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        style={{ cursor: 'pointer' }}
                      >
                        <h4 className="mega-block-title">{block.title}</h4>
                        <p className="mega-block-desc">{block.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                  {/*##### SINGLE IMAGE ##### */}
                  {activeMenu?.contentImage?.url && (
                    <img
                      className="megamenuMainImage"
                      src={activeMenu.contentImage.url}
                      alt="Menu Content"
                    />
                  )}
                  {/*#### GALERRRY ##### */}

                  {activeMenu?.gallery && activeMenu.gallery.length > 0 && (
                    <div className="Newmegamenuinner flexcontainer">
                      <div className="newarratai">
                        <div className="arattai-slider-wrapper">
                          <Slider {...sliderSettings}>
                            {activeMenu.gallery.map((item: any, imgIdx: number) => {
                              const hasLink = Boolean(item.link?.trim())
                              const isExternal = hasLink && /^https?:\/\//i.test(item.link.trim())
                              const normalizedHref = hasLink
                                ? isExternal
                                  ? item.link.trim()
                                  : item.link.trim().startsWith('/')
                                    ? item.link.trim()
                                    : `/${item.link.trim()}`
                                : ''

                              return (
                                <div key={imgIdx}>
                                  <div className="arattai-slide">
                                    {hasLink ? (
                                      isExternal ? (
                                        <a
                                          href={normalizedHref}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={() => setActiveMenu(null)}
                                          className="block cursor-pointer"
                                        >
                                          <img
                                            src={item.url}
                                            alt={item.alt}
                                            className="arattai-image"
                                          />
                                        </a>
                                      ) : (
                                        <Link
                                          href={normalizedHref}
                                          onClick={() => {
                                            if (activeMenu?.link) {
                                              sessionStorage.setItem('parentSlug', activeMenu.link)
                                            }
                                            setActiveMenu(null)
                                          }}
                                          className="block cursor-pointer"
                                        >
                                          <img
                                            src={item.url}
                                            alt={item.alt}
                                            className="arattai-image"
                                          />
                                        </Link>
                                      )
                                    ) : (
                                      <img
                                        src={item.url}
                                        alt={item.alt}
                                        className="arattai-image"
                                        onClick={() => handleGalleryClick(item.link)}
                                      />
                                    )}
                                  </div>
                                </div>
                              )
                            })}
                          </Slider>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/*#################### MOBILE MENUE NAVBAR ############################## */}

        <div className="Mobileheader">
          <div className="mobilesvgSize">
            <img src={iconEvents.src} alt="Events Icon" />
          </div>

          <div className="mobilesvgSize">
            <img src={iconEmail.src} alt="Email Icon" />
          </div>
          <div className="mobilesvgSize">
            <Link href="/.">
              {data?.logo && typeof data.logo === 'object' && 'url' in data.logo && (
                <img
                  src={`/media/${data.logo.filename}`}
                  alt={data.logo.alt || 'Site Logo'}
                  style={{ maxHeight: 60 }}
                />
              )}
            </Link>
          </div>
          <div className="mobilesvgSize" onClick={handleScrollToSearchForm}>
            <img
              src={iconSearch.src}
              alt="Search Icon"
              onClick={() => setSearchForm(true)}
              style={{ cursor: 'pointer' }}
            />
          </div>
          <div className="mobilesvgSize">
            <PageTranslator />
          </div>
          <div className="mobilesvgSize">
            <img
              src={iconHamburger.src}
              alt="Hamburger Menu Icon"
              onClick={() => setMenuBar(true)}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
        {/*####################  MENUE HAMBURGER ########################### */}

        {/*#################### MOBILE MENUE HAMBURGER ########################### */}

        <AnimatePresence>
          {searchForm && (
            <motion.div
              className="mobileSearchSectionsRow"
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 100000000,
              }}
            >
              <GlobalSearch placeholderText="" buttonText="" onClose={() => setSearchForm(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuBar && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{
              x: '0%',
              opacity: 1,
              transition: { duration: 0.5, ease: 'easeOut' },
            }}
            exit={{
              x: '100%',
              opacity: 0,
              transition: { duration: 0.4, ease: 'easeIn' },
            }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100vh',
              zIndex: 100000000,
              overflowY: 'auto',
            }}
          >
            <MenuBar
              setMenuBar={setMenuBar}
              menuItems={menuItems}
              drawerMenuItems={drawerMenuItems}
              logo={draweLogo}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* STICKY SOCIAL ################################## */}
      {socialLinks?.length > 0 && (
        <div className={`stickyIconsContainer ${footerReached ? 'footerreached' : ''}`}>
          {socialLinks.map((item: any, index: number) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${item.platform} border-0`}
            >
              <img
                src={item.icon?.url ?? `/media/${item.icon?.filename}`}
                alt={item.platform}
                width={30}
                height={30}
                style={{
                  objectFit: 'contain',
                }}
                className="!border-0"
              />
            </a>
          ))}
        </div>
      )}

      {/* POINTCAST ################################## */}
      {pointCast?.image && (
        <div id="mainfirst" className={`pointcastSticky ${footerReached ? 'footerreached' : ''}`}>
          <a target="_blank" href={pointCast?.url} rel="noopener noreferrer">
            <img
              src={pointCast.image?.url ?? `/media/${pointCast.image?.filename}`}
              alt="Pointcast"
            />
          </a>
        </div>
      )}
    </div>
  )
}
