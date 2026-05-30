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

  it('renders form with password fields', () => {
    renderRegister()
    // Use placeholder text which is reliably rendered by MUI TextField
    const passwordInput = screen.getByPlaceholderText(/enter a password/i)
    const confirmInput = screen.getByPlaceholderText(/confirm your password/i)
    expect(passwordInput).toBeInTheDocument()
    expect(confirmInput).toBeInTheDocument()
  })

  it('renders the register heading and sign in link', () => {
    renderRegister()
    // There are multiple elements matching "Register" (heading + button), so use getAllByText
    const registerElements = screen.getAllByText(/register/i)
    expect(registerElements.length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText(/sign in/i)).toBeInTheDocument()
  })

  it('has working password visibility toggles', async () => {
    renderRegister()
    const passwordInput = screen.getByPlaceholderText(/enter a password/i)
    const confirmInput = screen.getByPlaceholderText(/confirm your password/i)

    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(confirmInput).toHaveAttribute('type', 'password')

    // Both password fields have a "Show password" toggle button
    const toggles = screen.getAllByRole('button', { name: /show password/i })
    expect(toggles).toHaveLength(2)

    await userEvent.click(toggles[0])
    expect(passwordInput).toHaveAttribute('type', 'text')

    await userEvent.click(toggles[1])
    expect(confirmInput).toHaveAttribute('type', 'text')
  })

  it('renders a register submit button', () => {
    renderRegister()
    const registerBtns = screen.getAllByRole('button', { name: /register/i })
    expect(registerBtns.length).toBeGreaterThanOrEqual(1)
  })
})
