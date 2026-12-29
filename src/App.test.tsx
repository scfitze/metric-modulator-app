// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

function rhythmButton(picker: 'Old rhythm' | 'New rhythm', name: string) {
  const group = screen.getByRole('group', { name: picker })
  return within(group).getByRole<HTMLInputElement>('radio', { name })
}

test('picking a rhythm updates the new tempo', () => {
  render(<App />)
  expect(screen.queryByText('= 240')).not.toBeNull()

  fireEvent.click(rhythmButton('New rhythm', 'Eighths'))

  expect(screen.queryByText('= 360')).not.toBeNull()
})

test('the two pickers are independent', () => {
  render(<App />)

  fireEvent.click(rhythmButton('New rhythm', 'Quarter'))

  expect(rhythmButton('New rhythm', 'Quarter').checked).toBe(true)
  expect(rhythmButton('Old rhythm', 'Sixteenths').checked).toBe(true)
})

test('an empty tempo box shows a hint instead of a number', () => {
  render(<App />)

  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '' } })

  expect(screen.queryByText('Enter a tempo above 0')).not.toBeNull()
  expect(screen.queryByText(/^= /)).toBeNull()
})
