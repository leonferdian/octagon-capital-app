/**
 * @jest-environment jsdom
 */

import { render, screen } from '@testing-library/react'
import Card from '../card'
import { CardContent, CardHeader, CardTitle } from '../card'

describe('Card Component', () => {
  it('renders card with title and content', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Test content</p>
        </CardContent>
      </Card>
    )

    expect(screen.getByText('Test Card')).toBeInTheDocument()
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    const { container } = render(
      <Card>
        <CardContent>Test</CardContent>
      </Card>
    )

    const cardElement = container.firstChild
    expect(cardElement).toHaveClass('rounded-lg', 'border', 'bg-card')
  })
})
