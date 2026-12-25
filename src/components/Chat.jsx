import { Box, Divider, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { useMessages } from '../api/queries.js'
import useCurrentChannel from '../hooks/useCurrentChannel.js'
import MessagesList from './MessagesList.jsx'
import MessageForm from './MessageForm.jsx'

const Chat = () => {
  const { t } = useTranslation()
  const currentChannel = useCurrentChannel()
  const { data: messages = [] } = useMessages()

  const channelMessages = messages.filter(
    ({ channelId }) => channelId === currentChannel?.id,
  )

  return (
    <>
      <Box>
        <Text fw={700} truncate title={currentChannel?.name}>{currentChannel ? `# ${currentChannel.name}` : ''}</Text>
        <Text size="sm" c="dimmed">{t('chat.messages', { count: channelMessages.length })}</Text>
      </Box>
      <Divider my="sm" />
      <MessagesList messages={channelMessages} />
      {/* key: cada canal empieza con el formulario vacío y el foco en el campo */}
      <MessageForm key={currentChannel?.id} channelId={currentChannel?.id} />
    </>
  )
}

export default Chat
