import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Text, TextInput, Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import useAuthStore from '../store/authStore.js'

const LoginPage = () => {
  const { t } = useTranslation()
  const logIn = useAuthStore((state) => state.logIn)
  const navigate = useNavigate()
  const [authError, setAuthError] = useState(null)
  const [loading, setLoading] = useState(false)

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      username: '',
      password: '',
    },
  })

  const handleSubmit = async (values) => {
    setAuthError(null)
    setLoading(true)
    try {
      const response = await fetch('/api/v1/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      // fetch no lanza error con 401: hay que revisar el status a mano
      if (response.status === 401) {
        setAuthError(t('login.errors.credentials'))
        return
      }
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json() // { token, username }
      logIn(data)
      navigate('/', { replace: true })
    } catch {
      setAuthError(t('login.errors.connection'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container size={420} py="xl">
      <Title order={2} ta="center" mb="lg">{t('login.title')}</Title>
      <Paper withBorder shadow="sm" p="lg" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            label={t('login.username')}
            autoComplete="username"
            required
            key={form.key('username')}
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label={t('login.password')}
            autoComplete="current-password"
            required
            mt="md"
            key={form.key('password')}
            {...form.getInputProps('password')}
          />
          {authError && (
            <Alert color="red" variant="light" mt="md">
              {authError}
            </Alert>
          )}
          <Button type="submit" fullWidth mt="lg" loading={loading}>
            {t('login.submit')}
          </Button>
        </form>
      </Paper>
      <Text ta="center" size="sm" mt="md">
        {t('login.noAccount')}
        {' '}
        <Anchor component={Link} to="/signup" inherit>{t('login.signupLink')}</Anchor>
      </Text>
    </Container>
  )
}

export default LoginPage
