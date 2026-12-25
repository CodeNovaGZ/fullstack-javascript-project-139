import { Alert, Button, Group, Text } from '@mantine/core'
import { Trans, useTranslation } from 'react-i18next'
import { useRemoveChannel } from '../../api/queries.js'

const RemoveChannelModal = ({ channel, onClose }) => {
  const { t } = useTranslation()
  const { mutate, isPending, isError } = useRemoveChannel()

  const handleSubmit = (event) => {
    event.preventDefault()
    mutate({ id: channel.id }, { onSuccess: onClose })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Text style={{ overflowWrap: 'anywhere' }}>
        <Trans
          i18nKey="modals.removing.confirm"
          values={{ name: channel.name }}
          components={{ b: <b /> }}
        />
      </Text>
      {isError && (
        <Alert color="red" variant="light" mt="md">
          {t('modals.removing.error')}
        </Alert>
      )}
      <Group justify="flex-end" mt="lg">
        <Button variant="default" disabled={isPending} onClick={onClose}>{t('modals.cancel')}</Button>
        <Button type="submit" color="red" loading={isPending} data-autofocus>{t('modals.removing.submit')}</Button>
      </Group>
    </form>
  )
}

export default RemoveChannelModal
