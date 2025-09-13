"use client"

import { createContext, useContext, useReducer, useCallback, useEffect } from "react"

const AppContext = createContext()

const initialState = {
  user: null,
  theme: "light",
  notifications: [],
  currentPage: "home",
}

function appReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload }
    case "SET_THEME":
      return { ...state, theme: action.payload }
    case "ADD_NOTIFICATION":
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      }
    case "REMOVE_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      }
    case "SET_CURRENT_PAGE":
      return { ...state, currentPage: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light"
    dispatch({ type: "SET_THEME", payload: savedTheme })

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const setUser = useCallback((user) => dispatch({ type: "SET_USER", payload: user }), [])
  const setTheme = useCallback((theme) => {
    dispatch({ type: "SET_THEME", payload: theme })
    localStorage.setItem("theme", theme)

    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])
  const addNotification = useCallback(
    (notification) => dispatch({ type: "ADD_NOTIFICATION", payload: { ...notification, id: Date.now() } }),
    [],
  )
  const removeNotification = useCallback((id) => dispatch({ type: "REMOVE_NOTIFICATION", payload: id }), [])
  const setCurrentPage = useCallback((page) => dispatch({ type: "SET_CURRENT_PAGE", payload: page }), [])

  const value = {
    ...state,
    setUser,
    setTheme,
    addNotification,
    removeNotification,
    setCurrentPage,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}

export const useAppContext = useApp
