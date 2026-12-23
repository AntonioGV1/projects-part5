import { Alert } from '@mui/material'

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <Alert
      severity={notification.type === 'error' ? 'error' : 'success'}
      sx={{ marginTop: 2, marginBottom: 2 }}
    >
      {notification.message}
    </Alert>
  )
}

export default Notification