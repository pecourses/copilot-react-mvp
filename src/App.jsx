import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Feedbacks from './pages/Feedbacks'
import NewFeedback from './pages/NewFeedback'
import FeedbackDetails from './pages/FeedbackDetails'
import Header from './components/Header'

export default function App () {
  return (
    <div className='app'>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/feedbacks' element={<Feedbacks />} />
          <Route path='/feedbacks/new' element={<NewFeedback />} />
          <Route path='/feedbacks/:id' element={<FeedbackDetails />} />
        </Routes>
      </main>
    </div>
  )
}
