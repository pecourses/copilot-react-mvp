import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'

const schema = Yup.object({
  name: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  rating: Yup.number().min(1).max(5).required('Required'),
  message: Yup.string().required('Required')
})

export default function NewFeedback () {
  const nav = useNavigate()

  return (
    <div className='card'>
      <h2>New Feedback</h2>
      <Formik
        initialValues={{ name: '', email: '', rating: 5, message: '' }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          axios
            .post('http://localhost:3001/feedbacks', values)
            .then(() => nav('/feedbacks'))
            .finally(() => setSubmitting(false))
        }}
      >
        {({ isSubmitting }) => (
          <Form>
            <div>
              <label>Name</label>
              <Field name='name' />
              <div style={{ color: 'red' }}>
                <ErrorMessage name='name' />
              </div>
            </div>
            <div>
              <label>Email</label>
              <Field name='email' />
              <div style={{ color: 'red' }}>
                <ErrorMessage name='email' />
              </div>
            </div>
            <div>
              <label>Rating</label>
              <Field as='select' name='rating'>
                {[1, 2, 3, 4, 5].map(n => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Field>
              <div style={{ color: 'red' }}>
                <ErrorMessage name='rating' />
              </div>
            </div>
            <div>
              <label>Message</label>
              <Field as='textarea' name='message' rows={4} />
              <div style={{ color: 'red' }}>
                <ErrorMessage name='message' />
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              <button type='submit' disabled={isSubmitting}>
                Submit
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}
