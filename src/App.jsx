import { useCallback, useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import BreadsmithLogo from './components/BreadsmithLogo'
import ProductCard from './components/ProductCard'
import bakesIntroImage from '../images/bakes/bake-01.webp'
import founderPhoto from '../images/sam/sam-home.webp'
import breadsmithLogo from '../images/breadsmith-logo.png'
import './App.css'
import { siteData } from './siteData'

const instagramDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function formatInstagramDate(timestamp) {
  return instagramDateFormatter.format(new Date(timestamp))
}

function formatInstagramCaption(caption) {
  const singleLineCaption = caption.replace(/\s+/g, ' ').trim()

  return singleLineCaption.length > 120
    ? `${singleLineCaption.slice(0, 117)}...`
    : singleLineCaption
}

const pageTitles = {
  '/': 'Home',
  '/story': 'Story',
  '/menu': 'Menu',
  '/orders': 'Orders',
  '/where-to-find': 'Where to Find',
  '/contact': 'Contact',
}

const navigationItems = [
  { to: '/story', label: 'Story' },
  { to: '/menu', label: 'Menu' },
  { to: '/orders', label: 'Order' },
  { to: '/where-to-find', label: 'Where to Find' },
  { to: '/contact', label: 'Contact' },
]

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isHeaderCompact, setIsHeaderCompact] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderCompact(window.scrollY > 0)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleMobileMenuToggle = useCallback(() => {
    setIsMobileMenuOpen((open) => !open)
  }, [])
  const handleMobileMenuClose = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  return (
    <div className="site-shell">
      <PageMeta />
      <SiteHeader
        isHeaderCompact={isHeaderCompact}
        isMobileMenuOpen={isMobileMenuOpen}
        onMobileMenuToggle={handleMobileMenuToggle}
        onMobileMenuClose={handleMobileMenuClose}
      />
      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/where-to-find" element={<WhereToFindPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

function PageMeta() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${siteData.businessName} | ${
      pageTitles[location.pathname] ?? 'Bakery'
    }`
  }, [location.pathname])

  return null
}

function SiteHeader({
  isHeaderCompact,
  isMobileMenuOpen,
  onMobileMenuToggle,
  onMobileMenuClose,
}) {
  const location = useLocation()

  useEffect(() => {
    onMobileMenuClose()
  }, [location.pathname, onMobileMenuClose])

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className={isMobileMenuOpen ? 'menu-toggle menu-toggle-open' : 'menu-toggle'}
          onClick={onMobileMenuToggle}
          aria-expanded={isMobileMenuOpen}
          aria-controls="primary-nav"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="primary-nav"
          className={isMobileMenuOpen ? 'site-nav site-nav-open' : 'site-nav'}
          aria-label="Primary"
        >
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
              onClick={onMobileMenuClose}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <NavLink to="/" className="logo-link" aria-label="The Breadsmith home">
          <BreadsmithLogo
            className={isHeaderCompact ? 'brand-logo brand-logo-compact' : 'brand-logo'}
          />
        </NavLink>
        <div className="header-spacer" aria-hidden="true" />
      </div>
    </header>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero-block">
        <div className="hero-media">
          <div className="media-overlay">
            <h1>{siteData.hero.title}</h1>
            <div className="hero-actions">
              <NavLink to="/orders" className="button button-secondary hero-order-button">
                {siteData.hero.secondaryCta}
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="bakes-intro">
          <h2 className="bakes-intro-title">
            <span>{siteData.bakesIntro.titleLineOne}</span>
            <span>{siteData.bakesIntro.titleLineTwo}</span>
          </h2>
          <p className="bakes-intro-copy">{siteData.bakesIntro.description}</p>
          <div className="bakes-intro-hours-group">
            <p className="bakes-intro-label">{siteData.bakesIntro.hoursLabel}</p>
            <p className="bakes-intro-hours">{siteData.bakesIntro.hours}</p>
            {siteData.bakesIntro.closedNote ? (
              <p className="bakes-intro-hours">{siteData.bakesIntro.closedNote}</p>
            ) : null}
          </div>
          <NavLink className="bakes-intro-button" to="/where-to-find">
            {siteData.bakesIntro.cta}
          </NavLink>
        </div>
        <div className="bakes-intro-image-breakout">
          <img
            src={bakesIntroImage}
            alt=""
            className="bakes-intro-image"
          />
        </div>
      </section>

      {/* <section className="content-section">
        <div className="stat-strip">
          {siteData.hero.stats.map((item) => (
            <article key={item.label} className="stat-card">
              <p className="panel-number">{item.label}</p>
              <h2>{item.value}</h2>
            </article>
          ))}
        </div>
      </section> */}

      {/* <section id="featured-products" className="content-section accent-section">
        <SectionHeading
          eyebrow="Featured Products"
          title="Cut-out product styling, ready for real transparent PNGs later"
          intro="These cards use sculpted placeholder artwork now, but the layout is built so real cut-out product photos can replace them without changing the page structure."
        />
        <div className="product-grid product-grid-featured">
          {siteData.featuredProducts.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section> */}

      <section className="content-section">
        <div className="split-layout">
          <div className="story-teaser panel panel-soft">
            <p className="eyebrow">Story</p>
            <h2>A proper founder-led page rather than a generic about section</h2>
            <p>
              The story route now expects a strong image, a short origin story, and awards
              or mentions that build trust.
            </p>
            <NavLink to="/story" className="text-link">
              Read the story
            </NavLink>
          </div>
          <InstagramPreview />
        </div>
      </section>
    </>
  )
}

function StoryPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Story</p>
        <h1>{siteData.story.title}</h1>
        <p className="page-intro">{siteData.story.intro}</p>
      </section>

      <section className="content-section">
        <div className="story-layout">
          <div className="founder-photo">
            <div className="founder-photo-frame">
              <img
                src={founderPhoto}
                alt="Founder of The Breadsmith"
                className="founder-photo-image"
              />
            </div>
            <p>{siteData.story.founderNote}</p>
          </div>
          <div className="story-copy">
            {siteData.story.values.map((value) => (
              <article key={value.title} className="panel">
                <h2>{value.title}</h2>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section accent-section">
        <SectionHeading
          eyebrow="Awards & Mentions"
          title="Space for credibility signals once the real assets arrive"
          intro="This section is shaped by the references you shared, so award stamps, magazine features, and press mentions can slot in cleanly."
        />
        <div className="awards-grid">
          {siteData.awards.map((award) => (
            <article key={award} className="panel panel-soft">
              <p>{award}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function MenuPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Menu</p>
        <h1>Product-led cards with cleaner detail on demand</h1>
        <p className="page-intro">{siteData.menuIntro}</p>
      </section>

      <section className="content-section">
        <div className="menu-note">
          <p>{siteData.menuCollections.length} menu groups ready for real photography.</p>
          <a href={siteData.contact.instagramUrl} target="_blank" rel="noreferrer">
            View the live weekly drop
          </a>
        </div>
      </section>

      {siteData.menuCollections.map((collection) => (
        <section className="content-section" key={collection.title}>
          <SectionHeading
            eyebrow="Collection"
            title={collection.title}
            intro={collection.summary}
          />
          <div className="product-grid">
            {collection.items.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

function OrdersPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Orders</p>
        <h1>Make ordering feel simple even before there is a full checkout flow</h1>
        <p className="page-intro">{siteData.orders.intro}</p>
      </section>

      <section className="content-section">
        <div className="steps-grid">
          {siteData.orders.steps.map((step) => (
            <article key={step.step} className="panel">
              <p className="panel-number">{step.step}</p>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section accent-section">
        <SectionHeading
          eyebrow="Expectations"
          title="Set the rhythm clearly and reduce admin"
          intro="These are placeholder rules for now, but they give the page the right shape until the final ordering details are confirmed."
        />
        <div className="policy-list">
          {siteData.orders.policies.map((policy) => (
            <article key={policy} className="policy-row">
              <span />
              <p>{policy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading
          eyebrow="FAQ"
          title="Quick answers where customers actually need them"
          intro="A short FAQ helps stop simple logistics questions from turning into repeated DMs."
        />
        <div className="faq-grid">
          {siteData.faqs.map((faq) => (
            <article key={faq.question} className="panel panel-soft">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Keep the contact page direct and useful</h1>
        <p className="page-intro">{siteData.contact.intro}</p>
      </section>

      <section className="content-section">
        <div className="grid grid-three">
          <article className="panel">
            <p className="panel-number">Email</p>
            <h2>{siteData.contact.email}</h2>
            <p>Best for enquiries, larger orders, and collaborations.</p>
            <a className="text-link" href={`mailto:${siteData.contact.email}`}>
              Send an email
            </a>
          </article>
          <article className="panel">
            <p className="panel-number">Instagram</p>
            <h2>{siteData.contact.instagramHandle}</h2>
            <p>Use this for weekly drops, fresh bakes, and quick updates.</p>
            <a
              className="text-link"
              href={siteData.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open Instagram
            </a>
          </article>
          <article className="panel">
            <p className="panel-number">Collections</p>
            <h2>Weekend pickup</h2>
            <p>{siteData.contact.collectionDetails}</p>
            <p className="contact-note">{siteData.contact.collectionNote}</p>
          </article>
        </div>
      </section>

      <section className="content-section">
        <InstagramPreview />
      </section>
    </>
  )
}

function WhereToFindPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Where to Find</p>
        <h1>{siteData.whereToFind.title}</h1>
        <p className="page-intro">{siteData.whereToFind.intro}</p>
      </section>

      <section className="content-section">
        <div className="grid grid-three">
          {siteData.whereToFind.places.map((place) => (
            <article key={place.title} className="panel">
              <p className="panel-number">{place.label}</p>
              <h2>{place.title}</h2>
              <p>{place.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section accent-section">
        <SectionHeading
          eyebrow="Placeholder"
          title="Real location details can drop straight in here"
          intro={siteData.whereToFind.note}
        />
      </section>
    </>
  )
}

function normalizeInstagramFeed(feed) {
  const savedFeed = siteData.instagram
  if (feed?.username !== savedFeed.username || !Array.isArray(feed.posts)) return null

  const posts = feed.posts.flatMap((post) => {
    const imageUrl = post?.sizes?.medium?.mediaUrl ?? post?.sizes?.small?.mediaUrl
    if (!post?.id || !post.permalink || !imageUrl || !Number.isFinite(Date.parse(post.timestamp))) {
      return []
    }

    return [{
      id: post.id,
      permalink: post.permalink,
      timestamp: post.timestamp,
      imageUrl,
      caption: post.altText || post.caption || 'Instagram post',
    }]
  })

  if (posts.length === 0) return null

  return {
    username: feed.username,
    biography: typeof feed.biography === 'string' ? feed.biography : savedFeed.biography,
    profilePictureUrl: feed.profilePictureUrl || savedFeed.profilePictureUrl,
    followersCount: Number.isFinite(feed.followersCount) ? feed.followersCount : savedFeed.followersCount,
    followsCount: Number.isFinite(feed.followsCount) ? feed.followsCount : savedFeed.followsCount,
    posts,
  }
}

function InstagramPreview() {
  const [instagram, setInstagram] = useState(siteData.instagram)

  useEffect(() => {
    const request = new AbortController()

    async function refreshFeed() {
      try {
        const response = await fetch(siteData.instagram.feedUrl, { signal: request.signal })
        if (!response.ok) return

        const feed = normalizeInstagramFeed(await response.json())
        if (feed && !request.signal.aborted) setInstagram(feed)
      } catch {
        // Keep the saved preview available when Behold cannot be reached.
      }
    }

    refreshFeed()
    return () => request.abort()
  }, [])

  const instagramProfileUrl = `https://www.instagram.com/${instagram.username}/`

  return (
    <section className="instagram-panel">
      <div className="instagram-widget">
        <div className="instagram-profile">
          <img
            src={instagram.profilePictureUrl}
            alt={`Instagram profile for @${instagram.username}`}
            className="instagram-avatar"
          />
          <div className="instagram-profile-copy">
            <p className="instagram-handle">@{instagram.username}</p>
            <div className="instagram-stats">
              <span>{instagram.followersCount.toLocaleString()} followers</span>
              <span>{instagram.followsCount.toLocaleString()} following</span>
            </div>
            <p className="instagram-bio">{instagram.biography}</p>
          </div>
          <a
            className="instagram-profile-link"
            href={instagramProfileUrl}
            target="_blank"
            rel="noreferrer"
          >
            Follow on Instagram
          </a>
        </div>

        <div className="instagram-grid">
          {instagram.posts.slice(0, 6).map((post) => (
            <article key={post.id} className="instagram-post">
              <a
                className="instagram-thumb-link"
                href={post.permalink}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={post.imageUrl}
                  alt={formatInstagramCaption(post.caption)}
                  className="instagram-thumb"
                  loading="lazy"
                />
              </a>
              <p className="instagram-date">{formatInstagramDate(post.timestamp)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img src={breadsmithLogo} alt="" className="footer-logo" />
        <p>{siteData.tagline}</p>
      </div>
      <div className="footer-quick-links">
        <p className="panel-number">Quick Links</p>
        <div className="footer-link-list">
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/orders">Order</NavLink>
          <NavLink to="/where-to-find">Where to Find</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </div>
      <div className="footer-links">
        <a href={`mailto:${siteData.contact.email}`}>{siteData.contact.email}</a>
        <a href={siteData.contact.instagramUrl} target="_blank" rel="noreferrer">
          {siteData.contact.instagramHandle}
        </a>
      </div>
    </footer>
  )
}

export default App
