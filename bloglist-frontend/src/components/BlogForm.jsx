import { useState } from 'react'
import { TextField, Button, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = async event => {
    event.preventDefault()

    const created = await createBlog({ title, author, url })

    if (created) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ marginTop: 2, marginBottom: 2 }}>
        create new
      </Typography>

      <form onSubmit={addBlog}>
        <div>
          <TextField
            label="title"
            name="Title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            margin="normal"
          />
        </div>
        <div>
          <TextField
            label="author"
            name="Author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            margin="normal"
          />
        </div>
        <div>
          <TextField
            label="url"
            name="Url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            margin="normal"
          />
        </div>
        <Button type="submit" variant="contained" sx={{ marginTop: 1 }}>
          create
        </Button>
      </form>
    </div>
  )
}

export default BlogForm