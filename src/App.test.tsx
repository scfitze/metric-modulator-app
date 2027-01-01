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

test.each([
  ['Quarter triplets', '= 480', 'quarter triplets'],
  ['Dotted quarter', '= 1080', 'dotted quarters'],
  ['Dotted eighth', '= 540', 'dotted eighths'],
])('the %s button converts, and is named in the answer', (name, tempo, words) => {
  const { container } = render(<App />)

  fireEvent.click(rhythmButton('New rhythm', name))

  expect(screen.queryByText(tempo)).not.toBeNull()
  expect(container.querySelector('.summary')?.textContent).toContain(`match ${words} at`)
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

function customBox(picker: 'Old rhythm' | 'New rhythm', name: string) {
  return within(screen.getByRole('group', { name: picker })).getByLabelText(name)
}

test('a custom rhythm converts, and shows the answer in words', () => {
  const { container } = render(<App />)

  fireEvent.click(rhythmButton('New rhythm', 'Custom'))
  fireEvent.change(customBox('New rhythm', 'Number of notes'), { target: { value: '5' } })
  fireEvent.change(customBox('New rhythm', 'Note value'), { target: { value: 'eighth' } })

  expect(screen.queryByText('= 216')).not.toBeNull()
  expect(container.querySelector('.summary')?.textContent).toBe(
    'sixteenths at  = 180 match 5 over 3 eighths at  = 216',
  )
})

test('a custom rhythm starts as dotted eighths', () => {
  render(<App />)

  fireEvent.click(rhythmButton('New rhythm', 'Quarter'))
  fireEvent.click(rhythmButton('Old rhythm', 'Custom'))

  // 180 ÷ 0.75
  expect(screen.queryByText('= 240')).not.toBeNull()
})

test('a custom rhythm is kept while another button is picked', () => {
  render(<App />)

  fireEvent.click(rhythmButton('New rhythm', 'Custom'))
  fireEvent.change(customBox('New rhythm', 'Number of notes'), { target: { value: '7' } })
  fireEvent.click(rhythmButton('New rhythm', 'Eighths'))
  fireEvent.click(rhythmButton('New rhythm', 'Custom'))

  expect((customBox('New rhythm', 'Number of notes') as HTMLInputElement).value).toBe('7')
})

test.each(['', '0', '-2', '2.5', '100'])('a custom count of "%s" shows a hint', (count) => {
  render(<App />)

  fireEvent.click(rhythmButton('New rhythm', 'Custom'))
  fireEvent.change(customBox('New rhythm', 'Length of the space'), { target: { value: count } })

  expect(screen.queryByText('New rhythm: use whole numbers from 1 to 99')).not.toBeNull()
  expect(screen.queryByText(/^= /)).toBeNull()
})
