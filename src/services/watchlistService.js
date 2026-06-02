import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from './firebase.js'

const userWatchlistRef = (uid) => collection(db, 'users', uid, 'watchlist')

export function subscribeToWatchlist(uid, onNext, onError) {
  const listQuery = query(userWatchlistRef(uid), orderBy('updatedAt', 'desc'))

  return onSnapshot(
    listQuery,
    (snapshot) => {
      onNext(snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() })))
    },
    onError,
  )
}

export function addOrUpdateWatchlistItem(uid, movie, details) {
  const id = movie.imdbID
  const payload = {
    imdbID: movie.imdbID,
    title: movie.Title || movie.title,
    year: movie.Year || movie.year,
    poster: movie.Poster || movie.poster,
    type: movie.Type || movie.type || 'movie',
    rating: details.rating || 0,
    review: details.review || '',
    status: details.status || 'Plan to watch',
    updatedAt: serverTimestamp(),
  }

  return setDoc(doc(userWatchlistRef(uid), id), payload, { merge: true })
}

export function deleteWatchlistItem(uid, id) {
  return deleteDoc(doc(userWatchlistRef(uid), id))
}
