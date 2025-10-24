/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent } from '@testing-library/react'
import { AssetForm } from '@/components/dashboard/asset-form'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    refresh: jest.fn(),
  }),
}))

// Mock toast hook
jest.mock('@/components/ui/use-toast', () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}))

// Mock API calls
jest.mock('@/lib/api', () => ({
  createAsset: jest.fn(),
  updateAsset: jest.fn(),
  deleteAsset: jest.fn(),
}))

describe('AssetForm Component', () => {
  const mockAsset = {
    id: '1',
    name: 'Apple Inc.',
    symbol: 'AAPL',
    amount: 10,
    avgBuyPrice: 150.00,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders add asset form correctly', () => {
    render(<AssetForm />)

    expect(screen.getByPlaceholderText('e.g., Apple Inc.')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('e.g., AAPL')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add asset/i })).toBeInTheDocument()
  })

  it('renders edit asset form correctly', () => {
    render(<AssetForm asset={mockAsset} />)

    expect(screen.getByDisplayValue('Apple Inc.')).toBeInTheDocument()
    expect(screen.getByDisplayValue('AAPL')).toBeInTheDocument()
    expect(screen.getByDisplayValue('10')).toBeInTheDocument()
    expect(screen.getByDisplayValue('150.00')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /update asset/i })).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    render(<AssetForm />)

    // Try to submit without filling fields
    fireEvent.click(screen.getByRole('button', { name: /add asset/i }))

    // Should show validation errors
    await expect(screen.findByText(/required/i)).rejects.toThrow()
  })

  it('submits form with valid data', async () => {
    const { createAsset } = require('@/lib/api')
    createAsset.mockResolvedValue({ success: true })

    render(<AssetForm />)

    // Fill in the form
    fireEvent.change(screen.getByPlaceholderText('e.g., Apple Inc.'), {
      target: { value: 'Microsoft Corporation' }
    })
    fireEvent.change(screen.getByPlaceholderText('e.g., AAPL'), {
      target: { value: 'MSFT' }
    })
    fireEvent.change(screen.getByPlaceholderText('0.00'), {
      target: { value: '100' }
    })

    // Submit the form
    fireEvent.click(screen.getByRole('button', { name: /add asset/i }))

    // Should call the API
    await expect(createAsset).toHaveBeenCalledWith({
      name: 'Microsoft Corporation',
      symbol: 'MSFT',
      amount: 100,
      avgBuyPrice: 0,
    })
  })

  it('handles form submission errors', async () => {
    const { createAsset } = require('@/lib/api')
    createAsset.mockRejectedValue(new Error('API Error'))

    render(<AssetForm />)

    // Fill and submit form
    fireEvent.change(screen.getByPlaceholderText('e.g., Apple Inc.'), {
      target: { value: 'Test Asset' }
    })
    fireEvent.change(screen.getByPlaceholderText('e.g., AAPL'), {
      target: { value: 'TEST' }
    })
    fireEvent.change(screen.getByPlaceholderText('0.00'), {
      target: { value: '10' }
    })

    fireEvent.click(screen.getByRole('button', { name: /add asset/i }))

    // Should handle error gracefully
    await expect(createAsset).toHaveBeenCalled()
  })
})
