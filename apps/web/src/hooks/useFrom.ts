import { useEffect, useState } from 'react'

interface UseFormProps<T> {
  initialValues: T
  onSubmit: (values: T) => void
  validate: (values: T) => { [key: string]: string }
}

function useForm<T>({ initialValues, onSubmit, validate }: UseFormProps<T>) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
  }

  const handleSubmit = async (event: React.SyntheticEvent) => {
    setIsLoading(true)
    event.preventDefault()
    await new Promise((r) => setTimeout(r, 1000))
    setErrors(validate(values))
  }

  useEffect(() => {
    if (isLoading) {
      if (Object.keys(errors).length === 0) {
        onSubmit(values)
      }
      setIsLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errors])

  return {
    values,
    errors,
    isLoading,
    handleChange,
    handleSubmit
  }
}

export { useForm }
