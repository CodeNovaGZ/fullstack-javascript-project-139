import { Box, Divider, Text } from '@mantine/core'
import { useMessages } from '../api/queries.js'
import useCurrentChannel from '../hooks/useCurrentChannel.js'
import MessagesList from './MessagesList.jsx'
import MessageForm from './MessageForm.jsx'

const Chat = () => {
  const currentChannel = useCurrentChannel()
  const { data: messages = [] } = useMessages()

  const channelMessages = messages.filter(
    ({ channelId }) => channelId === currentChannel?.id,
  )

  return (
    <>
      <Box>
        <Text fw={700}>{currentChannel ? `# ${currentChannel.name}` : ''}</Text>
        <Text size="sm" c="dimmed">{`${channelMessages.length} mensajes`}</Text>
      </Box>
      <Divider my="sm" />
      <MessagesList messages={channelMessages} />
      <MessageForm channelId={currentChannel?.id} />
    </>
  )
}

export default Chat
