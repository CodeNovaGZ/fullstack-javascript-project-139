import {
  Alert, Button, Center, Flex, Group, Loader, Paper, Text, Title,
} from '@mantine/core'
import { useQueryClient } from '@tanstack/react-query'
import { useChannels, useMessages } from '../api/queries.js'
import ChannelsList from '../components/ChannelsList.jsx'
import Chat from '../components/Chat.jsx'
import ChannelModal from '../components/modals/ChannelModal.jsx'
import useAuthStore from '../store/authStore.js'
import useUiStore from '../store/uiStore.js'

const MainPage = () => {
  const username = useAuthStore((state) => state.username)
  const logOut = useAuthStore((state) => state.logOut)
  const isConnected = useUiStore((state) => state.isConnected)
  const queryClient = useQueryClient()
  const channelsQuery = useChannels()
  const messagesQuery = useMessages()

  const isLoading = channelsQuery.isPending || messagesQuery.isPending
  // Si falla una recarga posterior, se siguen mostrando los datos del caché
  const isError = channelsQuery.isLoadingError || messagesQuery.isLoadingError

  // Al salir se vacía el caché para no mostrar datos de la sesión anterior
  const handleLogOut = () => {
    queryClient.clear()
    logOut()
  }

  const renderContent = () => {
    if (isError) {
      return (
        <Alert color="red" variant="light">
          No se pudieron cargar los datos del chat
        </Alert>
      )
    }
    if (isLoading) {
      return <Center flex={1}><Loader /></Center>
    }
    return (
      <Flex flex={1} gap="md" mih={0}>
        <Paper withBorder p="md" w={240} display="flex" style={{ flexDirection: 'column' }}>
          <ChannelsList />
        </Paper>
        <Paper withBorder p="md" flex={1} miw={0} display="flex" style={{ flexDirection: 'column' }}>
          <Chat />
        </Paper>
        <ChannelModal />
      </Flex>
    )
  }

  return (
    <Flex direction="column" h="100vh" p="md" gap="md">
      <Group justify="space-between">
        <Title order={3}>Chat</Title>
        <Group gap="sm">
          <Text c="dimmed">{username}</Text>
          <Button variant="light" onClick={handleLogOut}>Salir</Button>
        </Group>
      </Group>
      {isConnected === false && (
        <Alert color="yellow" variant="light" role="status">
          Sin conexión, reconectando…
        </Alert>
      )}
      {renderContent()}
    </Flex>
  )
}

export default MainPage
