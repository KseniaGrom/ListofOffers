import React from 'react'
import './Listing.css'
import type { ListingItem, ListingProps } from '../types'

const MAX_TITLE_LENGTH = 50
const STOCK_LOW_THRESHOLD = 10
const STOCK_MEDIUM_THRESHOLD = 20

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
}

const isSupportedCurrency = (code: string): code is keyof typeof CURRENCY_SYMBOLS => {
  return code in CURRENCY_SYMBOLS
}

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  const validItems = Array.isArray(items) ? items : []

  if (validItems.length === 0) {
    return (
      <div className="empty-state">
        <p>No listings available</p>
      </div>
    )
  }

  return (
    <div className="product-grid">
      {validItems.map((item) => {
        const numericPrice = Number.parseFloat(item.price)
        const formattedPrice = Number.isNaN(numericPrice) 
          ? `${item.currency_code} 0.00`
          : isSupportedCurrency(item.currency_code)
            ? `${CURRENCY_SYMBOLS[item.currency_code]}${numericPrice.toFixed(2)}`
            : `${item.currency_code} ${numericPrice.toFixed(2)}`

        let stockClass: string
        if (item.quantity <= STOCK_LOW_THRESHOLD) {
          stockClass = 'stock-low'
        } else if (item.quantity <= STOCK_MEDIUM_THRESHOLD) {
          stockClass = 'stock-medium'
        } else {
          stockClass = 'stock-high'
        }

        const truncatedTitle = item.title.length > MAX_TITLE_LENGTH
          ? `${item.title.slice(0, MAX_TITLE_LENGTH)}…`
          : item.title

        const imageUrl = item.MainImage?.url_570xN ?? ''

        return (
          <div key={item.listing_id} className="product-card">
            <a 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="product-link"
            >
              <img 
                src={imageUrl} 
                alt={item.title} 
                className="product-image"
                loading="lazy"
                onError={(event: React.SyntheticEvent<HTMLImageElement>) => {
                  const target = event.currentTarget
                  target.src = '/placeholder-image.png'
                }}
              />
            </a>
            <div className="product-info">
              <h3 className="product-title">
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {truncatedTitle}
                </a>
              </h3>
              <div className="price-container">
                <div className="product-price">
                  {formattedPrice}
                </div>
                <span className={`stock-badge ${stockClass}`}>
                  {item.quantity} left
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Listing