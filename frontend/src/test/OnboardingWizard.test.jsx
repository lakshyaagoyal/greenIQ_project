import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import OnboardingWizard from '../Components/OnboardingWizard'

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}))

// Mock axios
vi.mock('axios', () => ({
  default: {
    post: vi.fn().mockRejectedValue(new Error('API not available')),
  },
  post: vi.fn().mockRejectedValue(new Error('API not available')),
}))

// Mock getApiUrl
vi.mock('../api/config', () => ({
  getApiUrl: () => 'http://localhost:5000',
}))

const renderOnboarding = () =>
  render(
    <BrowserRouter>
      <OnboardingWizard />
    </BrowserRouter>
  )

describe('OnboardingWizard Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('renders the welcome step initially', () => {
    renderOnboarding()
    expect(screen.getByText('Welcome to GreenIQ!')).toBeInTheDocument()
    expect(screen.getByText(/You're now part of an interactive learning community/)).toBeInTheDocument()
  })

  it('shows step progress indicators', () => {
    renderOnboarding()
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument()
    expect(screen.getByText('20%')).toBeInTheDocument()
  })

  it('has a Get Started button on welcome step', () => {
    renderOnboarding()
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument()
  })

  it('navigates to verify step when clicking Get Started', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /get started/i }))
    expect(screen.getByText('Verify Your Email')).toBeInTheDocument()
    expect(screen.getByText('Step 2 of 5')).toBeInTheDocument()
    expect(screen.getByText('40%')).toBeInTheDocument()
  })

  it('shows 6 code input boxes on verify step', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /get started/i }))

    const inputs = screen.getAllByRole('textbox')
    expect(inputs).toHaveLength(6)
  })

  it('shows demo code hint on verify step', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /get started/i }))

    expect(screen.getByText(/Demo: Use code/)).toBeInTheDocument()
    expect(screen.getByText('123456')).toBeInTheDocument()
  })

  it('has a Back button after first step', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /get started/i }))

    expect(screen.getByRole('button', { name: /back/i })).toBeInTheDocument()
  })

  it('navigates back to welcome from verify', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /get started/i }))
    await user.click(screen.getByRole('button', { name: /back/i }))

    expect(screen.getByText('Welcome to GreenIQ!')).toBeInTheDocument()
    expect(screen.getByText('Step 1 of 5')).toBeInTheDocument()
  })

  it('has a skip button', () => {
    renderOnboarding()
    expect(screen.getByRole('button', { name: /skip onboarding/i })).toBeInTheDocument()
  })

  it('renders the features step with highlight cards', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    // Navigate through welcome and verify (use demo code)
    await user.click(screen.getByRole('button', { name: /get started/i }))

    // Enter demo code "123456"
    const inputs = screen.getAllByRole('textbox')
    await user.type(inputs[0], '1')
    await user.type(inputs[1], '2')
    await user.type(inputs[2], '3')
    await user.type(inputs[3], '4')
    await user.type(inputs[4], '5')
    await user.type(inputs[5], '6')

    // Go to profile step
    await user.click(screen.getByRole('button', { name: /next/i }))

    // Profile step - make selections
    const selects = screen.getAllByRole('combobox')
    await user.selectOptions(selects[0], 'Mathematics')
    await user.selectOptions(selects[1], 'Improve grades')
    await user.selectOptions(selects[2], '4-6 hours')

    // Go to features step
    await user.click(screen.getByRole('button', { name: /next/i }))

    expect(screen.getByText('Explore Features')).toBeInTheDocument()
    expect(screen.getByText(/Access interactive courses and study materials/)).toBeInTheDocument()
    expect(screen.getByText(/Chat with Sathi/)).toBeInTheDocument()
  })

  it('renders the complete step at the end', async () => {
    renderOnboarding()
    const user = userEvent.setup()
    // Navigate through all steps
    await user.click(screen.getByRole('button', { name: /get started/i }))

    // Enter demo code on verify step
    const inputs = screen.getAllByRole('textbox')
    await user.type(inputs[0], '1')
    await user.type(inputs[1], '2')
    await user.type(inputs[2], '3')
    await user.type(inputs[3], '4')
    await user.type(inputs[4], '5')
    await user.type(inputs[5], '6')

    await user.click(screen.getByRole('button', { name: /next/i }))

    // Profile step - make selections
    const selects = screen.getAllByRole('combobox')
    await user.selectOptions(selects[0], 'Mathematics')
    await user.selectOptions(selects[1], 'Improve grades')
    await user.selectOptions(selects[2], '4-6 hours')

    await user.click(screen.getByRole('button', { name: /next/i }))

    // Features step
    await user.click(screen.getByRole('button', { name: /next/i }))

    expect(screen.getByText("You're All Set!")).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /go to dashboard/i })).toBeInTheDocument()
  })
})
