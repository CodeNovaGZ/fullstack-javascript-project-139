import {
  Anchor, Button, Group, Text,
} from '@mantine/core'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore.js'

const Header = () => {
  const token = useAuthStore((state) => state.token)
  const username = useAuthStore((state) => state.username)
  const logOut = useAuthStore((state) => state.logOut)
  const queryClient = useQueryClient()

  // Al salir se vacía el caché para no mostrar datos de la sesión anterior
  const handleLogOut = () => {
    queryClient.clear()
    logOut()
  }

  return (
    <Group
      component="header"
      justify="space-between"
      wrap="nowrap"
      px="md"
      py="sm"
      style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
    >
      <Anchor component={Link} to="/" fw={700} size="lg" c="inherit" style={{ whiteSpace: 'nowrap' }}>
        Hexlet Chat
      </Anchor>
      {token && (
        <Group gap="sm" wrap="nowrap" miw={0}>
          <Text c="dimmed" truncate>{username}</Text>
          <Button variant="light" flex="none" onClick={handleLogOut}>Log out</Button>
        </Group>
      )}
    </Group>
  )
}

export default Header
