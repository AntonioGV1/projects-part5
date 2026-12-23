import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import BlogForm from './BlogForm'

test('calls createBlog with the right details when a new blog is created', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn()

  render(<BlogForm createBlog={createBlog} />)

  const [titleInput, authorInput, urlInput] = screen.getAllByRole('textbox')

  await user.type(titleInput, 'Testing forms')
  await user.type(authorInput, 'Form Author')
  await user.type(urlInput, 'https://example.com/forms')
  await user.click(screen.getByText('create'))

  expect(createBlog).toHaveBeenCalledTimes(1)
  expect(createBlog).toHaveBeenCalledWith({
    title: 'Testing forms',
    author: 'Form Author',
    url: 'https://example.com/forms'
  })
})