import { ScrollArea, Text } from '@mantine/core'

const MessagesList = ({ messages }) => (
  <ScrollArea flex={1} py="sm">
    {messages.map(({ id, username, body }) => (
      <Text key={id} mb={4} style={{ wordBreak: 'break-word' }}>
        <b>{username}</b>
        {': '}
        {body}
      </Text>
    ))}
  </ScrollArea>
)

export default MessagesList
