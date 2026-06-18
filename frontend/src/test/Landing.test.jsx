import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Landing from '../pages/Home/Landing'

// Mock the Typewriter component
vi.mock('react-simple-typewriter', () => ({
  Typewriter: ({ words }) => <span data-testid="typewriter">{words?.[0]}</span>,
}))

// Mock child components
vi.mock('../pages/Home/Container', () => ({
  default: ({ palette, text }) => (
    <div data-testid="container" data-palette={palette} data-text={text} />
  ),
}))

// Mock lazy-loaded MapCommunities
vi.mock('../pages/Home/Mapbox/MapCommunities', () => ({
  default: () => <div data-testid="map-communities">Map</div>,
}))

// Mock Links data
vi.mock('../pages/Home/Links', () => ({
  Navbar_Links: [
    { name: 'Courses', path: '/courses', protected: false },
    { name: 'Mentors', path: '/mentors', protected: false },
  ],
  Footer_1_Links: [
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ],
  Footer_2_Links: [
    { name: 'Privacy', path: '/privacy' },
    { name: 'Terms', path: '/terms' },
  ],
  SocialLinks: [
    { icon: 'FB', name: 'Facebook' },
    { icon: 'TW', name: 'Twitter' },
  ],
}))

// Mock the GetUserQuery hook
vi.mock('../api/user', () => ({
  GetUserQuery: () => ({ data: null }),
}))

// Mock useTheme
vi.mock('../context/ThemeContext', () => ({
  useTheme: () => ({ darkMode: false, toggleDarkMode: vi.fn() }),
}))

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

const renderLanding = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Landing />
      </BrowserRouter>
    </QueryClientProvider>
  )

// Mock window.matchMedia (used by Landing for dark mode detection)
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})

describe('Landing Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('renders the GreenIQ branding in the navbar', () => {
    renderLanding()
    const brandElements = screen.getAllByText(/greeniq/i)
    expect(brandElements.length).toBeGreaterThan(0)
  })

  it('renders the Typewriter component', () => {
    renderLanding()
    expect(screen.getByTestId('typewriter')).toBeInTheDocument()
  })

  it('renders the GET STARTED button/link', () => {
    renderLanding()
    const getStartedBtns = screen.getAllByText(/get started/i)
    expect(getStartedBtns.length).toBeGreaterThan(0)
  })

  it('renders the chatbot button', () => {
    renderLanding()
    const chatbotImg = screen.getByAltText(/chatbot/i)
    expect(chatbotImg).toBeInTheDocument()
  })

  it('renders Container components', () => {
    renderLanding()
    const containers = screen.getAllByTestId('container')
    expect(containers.length).toBeGreaterThanOrEqual(2)
  })

  it('renders the Why Choose GreenIQ features section heading', () => {
    renderLanding()
    expect(screen.getByText(/why choose greeniq/i)).toBeInTheDocument()
  })

  it('renders footer with copyright', () => {
    renderLanding()
    expect(screen.getByText(/© greeniq 2023/i)).toBeInTheDocument()
  })
})
