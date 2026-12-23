import { useState, useEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useMatch
} from 'react-router-dom'

import { Container } from '@mui/material'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Navigation from './components/Navigation'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    try {
      const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
      if (loggedUserJSON) {
        const user = JSON.parse(loggedUserJSON)
        setUser(user)
        blogService.setToken(user.token)
      }
    } catch {
      window.localStorage.removeItem('loggedBlogappUser')
    }
  }, [])

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async event => {
    event.preventDefault()

    try {
      const loggedUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const createBlog = async blogObject => {
    try {
      const createdBlog = await blogService.create(blogObject)

      const owner = typeof createdBlog.user === 'string'
        ? { id: createdBlog.user, username: user.username, name: user.name }
        : createdBlog.user

      setBlogs(blogs.concat({ ...createdBlog, user: owner }))
      notify(`a new blog ${createdBlog.title} by ${createdBlog.author} added`)
      navigate('/')
      return true
    } catch (error) {
      const message = error.response?.data?.error || 'could not create the blog'
      notify(message, 'error')
      return false
    }
  }

  const likeBlog = async blog => {
    try {
      const returnedBlog = await blogService.update(blog.id, {
        user: blog.user?.id ?? blog.user,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url,
      })
      setBlogs(blogs.map(b =>
        b.id === blog.id ? { ...returnedBlog, user: blog.user } : b
      ))
    } catch {
      notify('could not like the blog', 'error')
    }
  }

  const removeBlog = async blog => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      return
    }

    try {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      notify(`blog ${blog.title} removed`)
      navigate('/')
    } catch (error) {
      const message = error.response?.data?.error || 'could not remove the blog'
      notify(message, 'error')
    }
  }

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(b => b.id === match.params.id)
    : null

  return (
    <Container>
      <Navigation user={user} handleLogout={handleLogout} />

      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={<BlogList blogs={blogs} />} />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate replace to="/" />
            ) : (
              <LoginForm
                username={username}
                password={password}
                handleUsernameChange={({ target }) => setUsername(target.value)}
                handlePasswordChange={({ target }) => setPassword(target.value)}
                handleSubmit={handleLogin}
              />
            )
          }
        />

        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blog={blog}
              user={user}
              likeBlog={likeBlog}
              removeBlog={removeBlog}
            />
          }
        />

        <Route
          path="/create"
          element={
            user ? (
              <BlogForm createBlog={createBlog} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />
      </Routes>
    </Container>
  )
}

export default App