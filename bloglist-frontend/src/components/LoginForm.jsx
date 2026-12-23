import { TextField, Button, Typography } from '@mui/material'

const LoginForm = ({
  username,
  password,
  handleUsernameChange,
  handlePasswordChange,
  handleSubmit,
}) => {
  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ marginTop: 2, marginBottom: 2 }}>
        Log in to application
      </Typography>

      <form onSubmit={handleSubmit}>
        <div>
          <TextField
            label="username"
            name="Username"
            value={username}
            onChange={handleUsernameChange}
            margin="normal"
          />
        </div>
        <div>
          <TextField
            label="password"
            name="Password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            margin="normal"
          />
        </div>
        <Button type="submit" variant="contained" sx={{ marginTop: 1 }}>
          login
        </Button>
      </form>
    </div>
  )
}

export default LoginForm