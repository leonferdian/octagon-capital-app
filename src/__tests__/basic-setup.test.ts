/**
 * @jest-environment jsdom
 */

describe('Basic Jest Setup', () => {
  it('should run basic arithmetic tests', () => {
    expect(1 + 1).toBe(2)
    expect(2 * 3).toBe(6)
    expect(10 / 2).toBe(5)
  })

  it('should handle string operations', () => {
    expect('hello world').toContain('world')
    expect('test'.length).toBe(4)
  })

  it('should handle async operations', async () => {
    const result = await Promise.resolve('async test')
    expect(result).toBe('async test')
  })

  it('should handle array operations', () => {
    const arr = [1, 2, 3, 4]
    expect(arr).toHaveLength(4)
    expect(arr).toContain(3)
  })
})
