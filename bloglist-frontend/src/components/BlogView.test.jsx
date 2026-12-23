import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import BlogView from './BlogView'

describe('<BlogView />', () => {
  const blog = {
    id: '1',
    title: 'Component testing is done with react-testing-library',
    author: 'Test Author',
    url: 'https://example.com/testing',
    likes: 7,
    user: { username: 'josea', name: 'Jose Antonio', id: 'u1' }
  }

  const renderView = user =>
    render(
      <BlogView blog={blog} user={user} likeBlog={vi.fn()} removeBlog={vi.fn()} />
    )

  test('unauthenticated users see the blog info and likes, but no buttons', () => {
    renderView(null)

    expect(screen.getByText(`${blog.title} ${blog.author}`)).toBeInTheDocument()
    expect(screen.getByText(blog.url)).toBeInTheDocument()
    expect(screen.getByText(/7 likes/)).toBeInTheDocument()

    expect(screen.queryByRole('button')).toBeNull()
  })

  test('a logged in user who is not the creator sees only the like button', () => {
    renderView({ username: 'otro', name: 'Otro Usuario' })

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('the creator sees both the like and the remove buttons', () => {
    renderView({ username: 'josea', name: 'Jose Antonio' })

    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'remove' })).toBeInTheDocument()
  })

  test('clicking like twice calls the handler twice', async () => {
    const likeBlog = vi.fn()
    const user = userEvent.setup()
    render(
      <BlogView
        blog={blog}
        user={{ username: 'otro', name: 'Otro Usuario' }}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )

    await user.click(screen.getByRole('button', { name: 'like' }))
    await user.click(screen.getByRole('button', { name: 'like' }))

    expect(likeBlog).toHaveBeenCalledTimes(2)
  })
})