import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import SkeletonLoader from '../Components/SkeletonLoader'

describe('SkeletonLoader Component', () => {
  it('renders default text skeleton with shimmer', () => {
    const { container } = render(<SkeletonLoader />)
    const inner = container.firstChild
    expect(inner).toBeInTheDocument()
    // Should have the shimmer animation class somewhere
    expect(container.innerHTML).toContain('animate-shimmer')
  })

  it('renders text skeleton with correct count', () => {
    const { container } = render(<SkeletonLoader type="text" count={3} />)
    // Each count produces 3 body lines plus 1 header line = 4 shimmer blocks
    const shimmerBlocks = container.querySelectorAll('.animate-shimmer')
    expect(shimmerBlocks.length).toBeGreaterThanOrEqual(4)
  })

  it('renders card skeleton with correct count', () => {
    const { container } = render(<SkeletonLoader type="card" count={2} />)
    const shimmerBlocks = container.querySelectorAll('.animate-shimmer')
    // Card has avatar + text + lines + buttons — many shimmer blocks
    expect(shimmerBlocks.length).toBeGreaterThan(10)
  })

  it('renders table skeleton', () => {
    const { container } = render(<SkeletonLoader type="table" count={3} />)
    const shimmerBlocks = container.querySelectorAll('.animate-shimmer')
    // Header row + 3 body rows × 4 columns = at least 16 shimmer blocks
    expect(shimmerBlocks.length).toBeGreaterThanOrEqual(16)
  })

  it('renders list skeleton with correct count', () => {
    const { container } = render(<SkeletonLoader type="list" count={4} />)
    const shimmerBlocks = container.querySelectorAll('.animate-shimmer')
    // 4 rows × (avatar + 2 text + badge) = at least 16 shimmer blocks
    expect(shimmerBlocks.length).toBeGreaterThanOrEqual(16)
  })

  it('renders profile skeleton', () => {
    render(<SkeletonLoader type="profile" />)
    // Profile has a large avatar, name area, and detail rows
    const shimmerBlocks = document.querySelectorAll('.animate-shimmer')
    expect(shimmerBlocks.length).toBeGreaterThanOrEqual(8)
  })

  it('renders dashboard skeleton', () => {
    const { container } = render(<SkeletonLoader type="dashboard" />)
    // Dashboard has header, 4 stat cards, and a table
    const shimmerBlocks = container.querySelectorAll('.animate-shimmer')
    expect(shimmerBlocks.length).toBeGreaterThan(20)
  })

  it('renders chart skeleton', () => {
    render(<SkeletonLoader type="chart" />)
    const shimmerBlocks = document.querySelectorAll('.animate-shimmer')
    // Chart has title + 12 bars + bar labels
    expect(shimmerBlocks.length).toBeGreaterThanOrEqual(14)
  })

  it('applies custom className', () => {
    const { container } = render(<SkeletonLoader className="my-custom-class" />)
    expect(container.firstChild).toHaveClass('my-custom-class')
  })
})
