import { Alert, Button, Group, TextInput } from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { useChannels } from '../../api/queries.js'

const normalize = (name) => name.trim().toLowerCase()

const NAME_LENGTH = { min: 3, max: 20 }

// Formulario común para crear y renombrar. channel: el canal que se renombra
const ChannelNameForm = ({
  channel, submitLabel, isPending, isError, onSubmit, onCancel,
}) => {
  const { t } = useTranslation()
  const { data: channels = [] } = useChannels()

  const isNameTaken = (value) => channels.some(
    ({ id, name }) => id !== channel?.id && normalize(name) === normalize(value),
  )

  const validateLength = hasLength(NAME_LENGTH, t('validation.length', NAME_LENGTH))

  const form = useForm({
    mode: 'controlled',
    initialValues: { name: channel?.name ?? '' },
    validate: {
      name: (value) => validateLength(value)
        ?? (isNameTaken(value) ? t('validation.channelExists') : null),
    },
  })

  const handleSubmit = ({ name }) => onSubmit(name.trim())

  const focusInput = () => form.getInputNode('name')?.focus()

  return (
    <form onSubmit={form.onSubmit(handleSubmit, focusInput)}>
      <TextInput
        label={t('modals.channelName')}
        autoComplete="off"
        data-autofocus
        readOnly={isPending}
        {...form.getInputProps('name')}
        onFocus={(event) => event.currentTarget.select()}
      />
      {isError && (
        <Alert color="red" variant="light" mt="md">
          {t('modals.saveError')}
        </Alert>
      )}
      <Group justify="flex-end" mt="lg">
        <Button variant="default" disabled={isPending} onClick={onCancel}>{t('modals.cancel')}</Button>
        <Button type="submit" loading={isPending}>{submitLabel}</Button>
      </Group>
    </form>
  )
}

export default ChannelNameForm
