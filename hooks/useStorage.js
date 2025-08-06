import { useCallback, useState, useEffect } from "react"
import Cookie from 'js-cookie'


export function useCookie({ key }) {
  const { getCookie } = useCookieStorage()
  const [value, setValue] = useState(getCookie(key))
  return [value, setValue]
}

export function useCookieStorage() {
  const setCookie = (key, defaultValue) => {
    const parseValue = JSON.stringify(defaultValue)
    Cookie.set(key, parseValue)
  }

  const getCookie = (key) => {
 
    const result = Cookie.get(key)

    if(result){
      return JSON.parse(result)
    }
  }

  const removeCookie = (key) => {
    Cookie.remove(key)
  }

  return {
    getCookie,
    setCookie,
    removeCookie
  }
}

export function useLocalStorage(key, defaultValue) {
  let storage
  if (typeof window !== "undefined") {
   storage=window.localStorage
  }
  return useStorage(key, defaultValue, storage)
}

function useStorage(key, defaultValue, storageObject) {
  const [value, setValue] = useState(() => {
    const jsonValue = storageObject?.getItem(key)
    if (jsonValue != null) return JSON.parse(jsonValue)

    if (typeof defaultValue === "function") {
      return defaultValue()
    } else {
      return defaultValue
    }
  })

  useEffect(() => {
    if (value === undefined) return storageObject.removeItem(key)
    storageObject.setItem(key, JSON.stringify(value))
  }, [key, value, storageObject])

  const remove = useCallback(() => {
    setValue(undefined)
  }, [])

  return [value, setValue, remove]
}