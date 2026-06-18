import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Login from '../Components/auth/Login'

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}))

// Mock the API module
vi.mock('../api', () => ({
  loginUser: vi.fn(),
}))

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

const renderLogin = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    </QueryClientProvider>
  )

describe('Login Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('renders the login form with email and password fields', () => {
    renderLogin()
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument()
    // Email input (native, no htmlFor association — use placeholder)
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    // Password field
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument()
  })

  it('renders the GreenIQ branding', () => {
    renderLogin()
    const brandElements = screen.getAllByText(/green/i)
    expect(brandElements.length).toBeGreaterThan(0)
  })

  it('displays a link to sign up', () => {
    renderLogin()
    expect(screen.getByText(/create one/i)).toBeInTheDocument()
  })

  it('has a working password visibility toggle', async () => {
    renderLogin()
    const passwordInput = screen.getByPlaceholderText('Enter your password')
    expect(passwordInput).toHaveAttribute('type', 'password')

    const toggleButton = screen.getByRole('button', { name: /show password/i })
    await userEvent.click(toggleButton)
    expect(passwordInput).toHaveAttribute('type', 'text')

    // Toggle back
    const hideButton = screen.getByRole('button', { name: /hide password/i })
    await userEvent.click(hideButton)
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('renders a Sign In submit button', () => {
    renderLogin()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('has role toggle between student and admin', () => {
    renderLogin()
    expect(screen.getByRole('button', { name: /student/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /admin\/staff/i })).toBeInTheDocument()
  })
})
