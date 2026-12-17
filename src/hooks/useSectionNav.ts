import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../lib/smoothScroll'

/**
 * Scrolls to a section on the home page. From any other route it first
 * navigates home and passes the target id so Home can scroll after mounting.
 */
export function useSectionNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return useCallback(
    (id: string) => {
      if (pathname === '/') {
        scrollToSection(id)
      } else {
        navigate('/', { state: { scrollTo: id } })
      }
    },
    [pathname, navigate],
  )
}
