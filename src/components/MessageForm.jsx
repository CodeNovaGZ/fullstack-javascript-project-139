import { useEffect, useRef } from 'react'
import { Alert, Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { useSendMessage } from '../api/queries.js'
import useUiStore from '../store/uiStore.js'

const MessageForm = ({ channelId }) => {
  const { t } = useTranslation()
  const inputRef = useRef(null)
  const { mutate, isPending, isError, isSuccess } = useSendMessage()
  const isModalOpen = useUiStore((state) => state.modal.type !== null)
  const form = useForm({
    mode: 'controlled',
    initialValues: { body: '' },
  })

  const body = form.values.body.trim()
  const canSend = Boolean(body && channelId) && !isPending

  useEffect(() => {
    if (isSuccess) {
      inputRef.current?.focus()
    }
  }, [isSuccess])

  // Al cerrar una ventana modal, el foco vuelve al campo del mensaje
  useEffect(() => {
    if (!isModalOpen) {
      inputRef.current?.focus()
    }
  }, [isModalOpen])

  const handleSubmit = () => {
    if (!canSend) {
      return
    }
    // El texto solo se borra si el servidor confirma el mensaje
    mutate({ body, channelId }, {
      onSuccess: () => form.reset(),
    })
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      {isError && (
        <Alert color="red" variant="light" mb="xs">
          {t('messageForm.error')}
        </Alert>
      )}
      <Group gap="xs" wrap="nowrap">
        <TextInput
          ref={inputRef}
          flex={1}
          placeholder={t('messageForm.placeholder')}
          aria-label={t('messageForm.label')}
          autoComplete="off"
          readOnly={isPending}
          {...form.getInputProps('body')}
        />
        <Button type="submit" disabled={!canSend} loading={isPending}>{t('messageForm.submit')}</Button>
      </Group>
    </form>
  )
}

export default MessageForm
