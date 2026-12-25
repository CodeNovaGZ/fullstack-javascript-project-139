import {
  Alert, Anchor, Button, Container, Paper, PasswordInput, Text, TextInput, Title,
} from '@mantine/core'
import { hasLength, useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useSignUp } from '../api/queries.js'
import useAuthStore from '../store/authStore.js'

const USERNAME_LENGTH = { min: 3, max: 20 }
const PASSWORD_MIN = 6

const createValidate = (t) => {
  const required = t('validation.required')
  const validateUsernameLength = hasLength(USERNAME_LENGTH, t('validation.length', USERNAME_LENGTH))

  return {
    username: (value) => (value.trim() ? validateUsernameLength(value) : required),
    // Sin hasLength: recorta los espacios, que en una contraseña sí cuentan
    password: (value) => {
      if (!value) {
        return required
      }
      return value.length < PASSWORD_MIN ? t('validation.passwordMin', { min: PASSWORD_MIN }) : null
    },
    confirmPassword: (value, { password }) => {
      if (!value) {
        return required
      }
      return value !== password ? t('validation.passwordsMismatch') : null
    },
  }
}

const SignupPage = () => {
  const { t } = useTranslation()
  const logIn = useAuthStore((state) => state.logIn)
  const navigate = useNavigate()
  const { mutate, isPending, error } = useSignUp()

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { username: '', password: '', confirmPassword: '' },
    validate: createValidate(t),
  })

  const isUsernameTaken = error?.status === 409

  const handleSubmit = ({ username, password }) => {
    mutate({ username: username.trim(), password }, {
      onSuccess: (data) => { // { token, username }
        logIn(data)
        navigate('/', { replace: true })
      },
      onError: ({ status }) => {
        if (status === 409) {
          form.setFieldError('username', t('signup.errors.usernameTaken'))
          form.getInputNode('username')?.focus()
        }
      },
    })
  }

  const focusFirstError = (errors) => form.getInputNode(Object.keys(errors)[0])?.focus()

  return (
    <Container size={420} py="xl">
      <Title order={2} ta="center" mb="lg">{t('signup.title')}</Title>
      <Paper withBorder shadow="sm" p="lg" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit, focusFirstError)}>
          <TextInput
            label={t('signup.username')}
            autoComplete="username"
            withAsterisk
            autoFocus
            readOnly={isPending}
            key={form.key('username')}
            {...form.getInputProps('username')}
          />
          <PasswordInput
            label={t('signup.password')}
            autoComplete="new-password"
            withAsterisk
            mt="md"
            readOnly={isPending}
            key={form.key('password')}
            {...form.getInputProps('password')}
          />
          <PasswordInput
            label={t('signup.confirmPassword')}
            autoComplete="new-password"
            withAsterisk
            mt="md"
            readOnly={isPending}
            key={form.key('confirmPassword')}
            {...form.getInputProps('confirmPassword')}
          />
          {error && !isUsernameTaken && (
            <Alert color="red" variant="light" mt="md">
              {t('signup.errors.failed')}
            </Alert>
          )}
          <Button type="submit" fullWidth mt="lg" loading={isPending}>
            {t('signup.submit')}
          </Button>
        </form>
      </Paper>
      <Text ta="center" size="sm" mt="md">
        {t('signup.hasAccount')}
        {' '}
        <Anchor component={Link} to="/login" inherit>{t('signup.loginLink')}</Anchor>
      </Text>
    </Container>
  )
}

export default SignupPage
