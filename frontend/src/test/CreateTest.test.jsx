import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CreateTest from '../Components/mentor/Createtest'

// Mock react-hot-toast
vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
  toast: { success: vi.fn(), error: vi.fn() },
}))

// Mock the test API
vi.mock('../api/test', () => ({
  createTest: vi.fn(),
}))

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
})

const renderCreateTest = () =>
  render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <CreateTest />
      </BrowserRouter>
    </QueryClientProvider>
  )

describe('CreateTest Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the main heading', () => {
    renderCreateTest()
    expect(screen.getByText('Create a Test')).toBeInTheDocument()
  })

  it('renders the test details heading and question builder heading', () => {
    renderCreateTest()
    expect(screen.getByText('Test Details')).toBeInTheDocument()
    expect(screen.getByText('Add a Question')).toBeInTheDocument()
  })

  it('renders form field labels (MUI may render labels twice)', () => {
    renderCreateTest()
    // MUI renders labels as both a <label> and a <span>, so use getAllByText
    const testNameLabels = screen.getAllByText(/Test Name/i)
    expect(testNameLabels.length).toBeGreaterThanOrEqual(1)

    const subjectLabels = screen.getAllByText(/Subject/i)
    expect(subjectLabels.length).toBeGreaterThanOrEqual(1)

    const classLabels = screen.getAllByText(/Class/i)
    expect(classLabels.length).toBeGreaterThanOrEqual(1)

    const descLabels = screen.getAllByText('Description')
    expect(descLabels.length).toBeGreaterThanOrEqual(1)
  })

  it('has question-related elements', () => {
    renderCreateTest()
    const questionLabels = screen.getAllByText(/Question/i)
    expect(questionLabels.length).toBeGreaterThanOrEqual(1)

    const optionLabels = screen.getAllByText(/Options/i)
    expect(optionLabels.length).toBeGreaterThanOrEqual(1)
  })

  it('shows two initial option fields', () => {
    renderCreateTest()
    // MUI renders the label text in multiple DOM nodes (label + assistive span)
    const optionLabels = screen.getAllByText(/Option \d/i)
    expect(optionLabels.length).toBeGreaterThanOrEqual(2)
  })

  it('has an Add option button', () => {
    renderCreateTest()
    expect(screen.getByText(/Add option/i)).toBeInTheDocument()
  })

  it('has an Add to Test button', () => {
    renderCreateTest()
    expect(screen.getByText('Add to Test')).toBeInTheDocument()
  })

  it('has a Create Test button showing 0 questions initially', () => {
    renderCreateTest()
    expect(screen.getByText('Create Test with 0 Questions')).toBeInTheDocument()
  })

  it('renders textboxes (form inputs)', () => {
    renderCreateTest()
    const textboxes = screen.getAllByRole('textbox')
    expect(textboxes.length).toBeGreaterThanOrEqual(1)
  })
})
