import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button, Typography } from '@mui/material'

const hover = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

const Navigation = ({ user, handleLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={hover}>
          blogs
        </Button>

        {user === null ? (
          <Button color="inherit" component={Link} to="/login" sx={hover}>
            login
          </Button>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/create" sx={hover}>
              create new
            </Button>
            <Typography component="span" sx={{ marginLeft: 'auto', marginRight: 2 }}>
              {user.name} logged in
            </Typography>
            <Button color="inherit" onClick={handleLogout} sx={hover}>
              logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navigation