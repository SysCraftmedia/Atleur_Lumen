
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Plus, Search, X } from 'lucide-react'
import { menuCategories, menuItems } from '../data/menuData'
import useDialogFocus from '../utils/useDialogFocus'

export default function Menu({ onAddToCart, onOpenReservation }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const [addedNotice, setAddedNotice] = useState('')
  const noticeTimerRef = useRef(null)

  const closeProductDialog = () => setSelectedItem(null)
  const productDialogRef = useDialogFocus(
    Boolean(selectedItem),
    closeProductDialog
  )

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory

      const searchableText = [
        item.name,
        item.description,
        item.tag,
        item.origin,
        ...(item.notes || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return matchesCategory && searchableText.includes(query)
    })
  }, [activeCategory, searchQuery])

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current)
      }
    }
  }, [])

  const addItem = (item) => {
    onAddToCart(item)
    setAddedNotice(`${item.name} added to your tasting box.`)

    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current)
    }

    noticeTimerRef.current = window.setTimeout(() => {
      setAddedNotice('')
      noticeTimerRef.current = null
    }, 2500)
  }

  return (
    <main className="page-content menu-page ordering-menu">

      {addedNotice && (
        <div className="menu-toast" role="status">
          <span>{addedNotice}</span>
          <button
            type="button"
            onClick={() => setAddedNotice('')}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* MENU HEADER */}
      <section className="ordering-header">
        <div className="container">
          <div className="ordering-heading">
            <div>
              <span className="eyebrow">ATELIER LUMEN · COFFEE & KITCHEN</span>
              <h1>Explore Our <em>Menu.</em></h1>
              <p>
                Find your favourites, freshly prepared and ready to enjoy.
              </p>
            </div>

            <button
              type="button"
              className="button button-outline ordering-visit"
              onClick={onOpenReservation}
            >
              Plan a visit <ArrowRight size={15} />
            </button>
          </div>

          {/* SEARCH */}
          <div className="ordering-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search coffee, pastries, food..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search menu items"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* CATEGORY NAVIGATION */}
          <nav className="ordering-categories" aria-label="Menu categories">
            {menuCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={
                  activeCategory === category.id ? 'active' : ''
                }
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
              >
                {category.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="ordering-products container">
        <div className="ordering-results">
          <div>
            <span className="eyebrow">FRESHLY PREPARED</span>
            <h2>
              {activeCategory === 'all'
                ? 'Our Menu'
                : menuCategories.find(
                    (category) => category.id === activeCategory
                  )?.label}
            </h2>
          </div>

          <span className="ordering-count">
            {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {filteredItems.length > 0 ? (
          <div className="ordering-grid">
            {filteredItems.map((item) => (
              <article className="ordering-card" key={item.id}>
                <button
                  type="button"
                  className="ordering-image"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View ${item.name} details`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />
                  {item.tag && (
                    <span className="ordering-tag">{item.tag}</span>
                  )}
                </button>

                <div className="ordering-card-content">
                  <div className="ordering-card-title">
                    <h3>{item.name}</h3>
                    <span className="ordering-price">Rs. {item.price}</span>
                  </div>

                  <p>{item.description}</p>

                  <div className="ordering-card-bottom">
                    <button
                      type="button"
                      className="ordering-details"
                      onClick={() => setSelectedItem(item)}
                    >
                      View details
                    </button>

                    <button
                      type="button"
                      className="ordering-add"
                      onClick={() => addItem(item)}
                      aria-label={`Add ${item.name} to tasting box`}
                    >
                      <Plus size={17} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="ordering-empty">
            <h3>No items found</h3>
            <p>Try another search or explore a different category.</p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('all')
              }}
            >
              View all items
            </button>
          </div>
        )}
      </section>

      {/* PRODUCT DETAILS MODAL */}
      {selectedItem && (
        <div
          className="ordering-modal"
          onClick={closeProductDialog}
        >
          <div
            className="ordering-modal-content"
            ref={productDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ordering-modal-title"
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ordering-modal-close"
              onClick={closeProductDialog}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <img
              className="ordering-modal-image"
              src={selectedItem.image}
              alt={selectedItem.name}
            />

            <div className="ordering-modal-copy">
              <span className="eyebrow">{selectedItem.tag}</span>
              <h2 id="ordering-modal-title">{selectedItem.name}</h2>
              <p>{selectedItem.description}</p>

              {selectedItem.notes?.length > 0 && (
                <p className="ordering-modal-notes">
                  {selectedItem.notes.join(' · ')}
                </p>
              )}

              <div className="ordering-modal-bottom">
                <strong>${selectedItem.price}</strong>
                <button
                  type="button"
                  className="ordering-add"
                  onClick={() => {
                    addItem(selectedItem)
                    closeProductDialog()
                  }}
                >
                  <Plus size={17} /> Add to tasting box
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
