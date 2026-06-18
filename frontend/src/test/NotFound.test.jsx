import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import NotFound from '../pages/NotFound'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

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

const renderNotFound = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    </QueryClientProvider>
  )

describe('NotFound 404 Page', () => {
  it('renders 404 text', () => {
    renderNotFound()
    expect(screen.getByText('404')).toBeInTheDocument()
  })

  it('renders "Page Not Found" heading', () => {
    renderNotFound()
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
  })

  it('renders description message', () => {
    renderNotFound()
    expect(
      screen.getByText(/Looks like this page wandered off/i)
    ).toBeInTheDocument()
  })

  it('renders Go Back button', () => {
    renderNotFound()
    expect(screen.getByText('Go Back')).toBeInTheDocument()
  })

  it('renders Home Page link', () => {
    renderNotFound()
    expect(screen.getByText('Home Page')).toBeInTheDocument()
  })

  it('renders Contact Us link', () => {
    renderNotFound()
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })

  it('renders quick links section', () => {
    renderNotFound()
    expect(screen.getByText('About Us')).toBeInTheDocument()
    expect(screen.getByText('Faculty')).toBeInTheDocument()
    expect(screen.getByText('Notices')).toBeInTheDocument()
  })

  it('renders the GreenIQ logo link', () => {
    renderNotFound()
    const logoLink = screen.getByRole('link', { name: /greeniq/i })
    expect(logoLink).toBeInTheDocument()
  })
})
