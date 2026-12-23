import { Card, CardContent, CardActions, Button, Typography } from '@mui/material'

const BlogView = ({ blog, user, likeBlog, removeBlog }) => {
  if (!blog) {
    return null
  }

  const href = /^https?:\/\//.test(blog.url) ? blog.url : `https://${blog.url}`

  const isOwner = Boolean(
    user && blog.user && blog.user.username === user.username
  )

  return (
    <Card sx={{ marginTop: 2 }}>
      <CardContent>
        <Typography variant="h4" component="h2" gutterBottom>
          {blog.title} {blog.author}
        </Typography>

        <Typography gutterBottom>
          <a href={href} target="_blank" rel="noreferrer">{blog.url}</a>
        </Typography>

        <Typography>{blog.likes} likes</Typography>

        <Typography color="text.secondary">
          {blog.user && `added by ${blog.user.name}`}
        </Typography>
      </CardContent>

      <CardActions>
        {user && (
          <Button variant="contained" size="small" onClick={() => likeBlog(blog)}>
            like
          </Button>
        )}
        {isOwner && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => removeBlog(blog)}
          >
            remove
          </Button>
        )}
      </CardActions>
    </Card>
  )
}

export default BlogView