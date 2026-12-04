import { createContext, useContext } from 'react'

// `ready` becomes true once the intro preloader has finished,
// so hero animations don't play hidden behind it.
export const AppContext = createContext({ ready: true })
export const useApp = () => useContext(AppContext)
