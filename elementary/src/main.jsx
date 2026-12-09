import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import EnhancedCourseApp from './EnhancedCourseApp.jsx'
import './pastelCourse.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EnhancedCourseApp />
  </StrictMode>,
)
