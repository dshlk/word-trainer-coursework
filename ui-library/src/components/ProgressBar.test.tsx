import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'

import { ProgressBar } from './ProgressBar'

describe('ProgressBar', () => {
  test('отображает 50% прогресса', () => {
    render(<ProgressBar current={5} total={10} />)

    expect(screen.getByText('50% выучено')).toBeTruthy()
  })

  test('отображает 100% прогресса', () => {
    render(<ProgressBar current={10} total={10} />)

    expect(screen.getByText('100% выучено')).toBeTruthy()
  })

  test('отображает 0%, если слов нет', () => {
    render(<ProgressBar current={0} total={0} />)

    expect(screen.getByText('0% выучено')).toBeTruthy()
  })

  test('не превышает 100%', () => {
    render(<ProgressBar current={15} total={10} />)

    expect(screen.getByText('100% выучено')).toBeTruthy()
  })

  test('не показывает отрицательный процент', () => {
    render(<ProgressBar current={-5} total={10} />)

    expect(screen.getByText('0% выучено')).toBeTruthy()
  })

  test('задаёт правильное значение для progressbar', () => {
    render(<ProgressBar current={3} total={10} />)

    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow'))
      .toBe('30')
  })
})
