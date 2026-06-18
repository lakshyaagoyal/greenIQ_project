import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Register from '../Components/auth/Register'

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}))

vi.mock('../api', () => ({
  registerUser: vi.fn(),
}))

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

const renderRegister = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Register />
      </BrowserRouter>
    </QueryClientProvider>
  )

describe('Register Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('renders the heading and sign-in link', () => {
    renderRegister()
    // 'Create Account' appears both in the h1 heading and the submit button
    const createAccountElements = screen.getAllByText('Create Account')
    expect(createAccountElements.length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText('Sign In')).toBeInTheDocument()
  })

  it('renders all form fields with correct placeholders', () => {
    renderRegister()
    expect(screen.getByPlaceholderText('Enter your full name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('e.g., Class 10, Grade A')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter 10-digit phone number')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Create a password (min. 6 characters)')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Re-enter your password')).toBeInTheDocument()
  })

  it('has password fields hidden by default', () => {
    renderRegister()
    const passwordInput = screen.getByPlaceholderText('Create a password (min. 6 characters)')
    const confirmInput = screen.getByPlaceholderText('Re-enter your password')
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(confirmInput).toHaveAttribute('type', 'password')
  })

  it('has working password visibility toggles', async () => {
    renderRegister()
    const passwordInput = screen.getByPlaceholderText('Create a password (min. 6 characters)')
    const confirmInput = screen.getByPlaceholderText('Re-enter your password')

    // Both password fields should have a toggle button with "Show password" label
    const showToggles = screen.getAllByLabelText('Show password')
    expect(showToggles).toHaveLength(2)

    await userEvent.click(showToggles[0])
    expect(passwordInput).toHaveAttribute('type', 'text')

    await userEvent.click(showToggles[1])
    expect(confirmInput).toHaveAttribute('type', 'text')

    // Toggle labels should now be "Hide password"
    const hideToggles = screen.getAllByLabelText('Hide password')
    expect(hideToggles).toHaveLength(2)
  })

  it('renders a submit button with "Create Account" text', () => {
    renderRegister()
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
  })

  it('renders footer navigation links', () => {
    renderRegister()
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })
})
