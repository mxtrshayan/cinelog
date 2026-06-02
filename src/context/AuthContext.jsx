import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth } from '../services/firebase.js'
import { AuthContext, isAllowedUser } from './AuthContext.js'

function verificationActionSettings() {
  const origin = typeof window === 'undefined' ? undefined : window.location.origin

  return origin
    ? {
        url: `${origin}/verify-email`,
        handleCodeInApp: false,
      }
    : undefined
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authVersion, setAuthVersion] = useState(0)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signup = async ({ name, email, password }) => {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    if (name) {
      await updateProfile(credential.user, { displayName: name })
    }
    await sendEmailVerification(credential.user, verificationActionSettings())
    return credential.user
  }

  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password)

    if (!isAllowedUser(credential.user)) {
      await signOut(auth)
      throw new Error('Please verify your email before logging in.')
    }

    return credential
  }

  const loginWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider())
  const logout = () => signOut(auth)
  const resendCurrentUserVerificationEmail = async () => {
    if (!auth.currentUser) {
      throw new Error('Please sign up or log in again to request a new verification email.')
    }

    await sendEmailVerification(auth.currentUser, verificationActionSettings())
  }

  const reloadCurrentUser = async () => {
    if (!auth.currentUser) {
      throw new Error('Please sign up or log in again to check verification.')
    }

    await auth.currentUser.reload()
    setCurrentUser(auth.currentUser)
    setAuthVersion((version) => version + 1)
    return auth.currentUser
  }

  const resendVerificationEmail = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password)

    if (credential.user.emailVerified) {
      await signOut(auth)
      throw new Error('This email is already verified. You can log in now.')
    }

    await sendEmailVerification(credential.user, verificationActionSettings())
    await signOut(auth)
  }

  const updateDisplayName = async (displayName) => {
    if (!auth.currentUser) {
      throw new Error('You must be logged in to update your name.')
    }

    await updateProfile(auth.currentUser, { displayName })
    await auth.currentUser.reload()
    setCurrentUser(auth.currentUser)
    setAuthVersion((version) => version + 1)
    return auth.currentUser
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        authVersion,
        isVerified: isAllowedUser(currentUser),
        loading,
        login,
        loginWithGoogle,
        logout,
        reloadCurrentUser,
        resendCurrentUserVerificationEmail,
        resendVerificationEmail,
        signup,
        updateDisplayName,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
