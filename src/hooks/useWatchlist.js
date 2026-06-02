import { useEffect, useMemo, useState } from 'react'
import { isAllowedUser, useAuth } from '../context/AuthContext.js'
import {
  addOrUpdateWatchlistItem,
  deleteWatchlistItem,
  subscribeToWatchlist,
} from '../services/watchlistService.js'

export function useWatchlist() {
  const { currentUser } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(Boolean(currentUser))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAllowedUser(currentUser)) {
      Promise.resolve().then(() => {
        setItems([])
        setLoading(false)
      })
      return undefined
    }

    const unsubscribe = subscribeToWatchlist(
      currentUser.uid,
      (nextItems) => {
        setItems(nextItems)
        setLoading(false)
      },
      (watchError) => {
        setError(watchError.message)
        setLoading(false)
      },
    )

    return unsubscribe
  }, [currentUser])

  const itemByImdbId = useMemo(() => {
    return items.reduce((map, item) => {
      map[item.imdbID] = item
      return map
    }, {})
  }, [items])

  const saveItem = (movie, details) => {
    if (!isAllowedUser(currentUser)) {
      throw new Error('Please verify your email before accessing CineLog.')
    }
    return addOrUpdateWatchlistItem(currentUser.uid, movie, details)
  }

  const removeItem = (id) => {
    if (!isAllowedUser(currentUser)) {
      throw new Error('Please verify your email before accessing CineLog.')
    }
    return deleteWatchlistItem(currentUser.uid, id)
  }

  return { error, itemByImdbId, items, loading, removeItem, saveItem }
}
