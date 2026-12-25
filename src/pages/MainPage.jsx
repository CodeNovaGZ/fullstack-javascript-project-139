import {
  Alert, Center, Flex, Loader, Paper,
} from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { useChannels, useMessages } from '../api/queries.js'
import ChannelsList from '../components/ChannelsList.jsx'
import Chat from '../components/Chat.jsx'
import ChannelModal from '../components/modals/ChannelModal.jsx'
import useUiStore from '../store/uiStore.js'

const MainPage = () => {
  const { t } = useTranslation()
  const isConnected = useUiStore((state) => state.isConnected)
  const channelsQuery = useChannels()
  const messagesQuery = useMessages()

  const isLoading = channelsQuery.isPending || messagesQuery.isPending
  // Si falla una recarga posterior, se siguen mostrando los datos del caché
  const isError = channelsQuery.isLoadingError || messagesQuery.isLoadingError

  const renderContent = () => {
    if (isError) {
      return (
        <Alert color="red" variant="light">
          {t('chat.loadError')}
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
    <Flex direction="column" h="100%" p="md" gap="md">
      {isConnected === false && (
        <Alert color="yellow" variant="light" role="status">
          {t('chat.disconnected')}
        </Alert>
      )}
      {renderContent()}
    </Flex>
  )
}

export default MainPage
