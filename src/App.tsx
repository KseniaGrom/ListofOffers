import React from 'react'
import './App.css'
import Listing from './components/Listing'
import data from './data/etsy.json'
import type { ListingItem } from './types'

const isValidListingItem = (item: unknown): item is ListingItem => {
  if (!item || typeof item !== 'object') return false
  
  const obj = item as Record<string, unknown>
  
  return (
    typeof obj.listing_id === 'number' &&
    typeof obj.url === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.currency_code === 'string' &&
    typeof obj.price === 'string' &&
    typeof obj.quantity === 'number'
  )
}

const parseListingsData = (data: unknown): ListingItem[] => {
  if (!Array.isArray(data)) {
    return []
  }
  
  return data.filter(isValidListingItem)
}

const App: React.FC = () => {
  const listings = parseListingsData(data)

  return (
    <div className="app">
      <main className="app-main">
        <Listing items={listings} />
      </main>
    </div>
  )
}

export default App