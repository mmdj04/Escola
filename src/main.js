import './index.css'

import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import { createPinia } from 'pinia'

import {
  Button,
  Card,
  Input,
  setConfig,
  frappeRequest,
  resourcesPlugin,
} from 'frappe-ui'

// Mock frappeRequest for standalone mode (no backend)
setConfig('resourceFetcher', async (options) => {
  console.log('Mock API call:', options.url)
  // Return mock data based on the URL
  return getMockData(options.url, options.params)
})

// create a pinia instance
let pinia = createPinia()

let app = createApp(App)

app.use(pinia)
app.use(router)
app.use(resourcesPlugin)

app.component('Button', Button)
app.component('Card', Card)
app.component('Input', Input)

router.isReady().then(() => {
  app.mount('#app')
})

// Mock data generator
function getMockData(url, params = {}) {
  const mockResponses = {
    'login': { message: 'Logged in' },
    'logout': { message: 'Logged out' },
    'education.education.api.get_user_info': {
      message: {
        name: 'Administrator',
        full_name: 'Administrator',
        user_image: '',
        email: 'admin@example.com',
      }
    },
    'education.education.api.get_student_info': {
      message: {
        name: 'EDU-STU-2024-00001',
        student_name: 'John Doe',
        student_email_id: 'john@example.com',
        program: 'Computer Science',
        current_program: { program: 'Computer Science' },
        student_groups: ['CS-A', 'CS-B'],
        address_line_1: '123 Main St',
        address_line_2: '',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        pincode: '10001',
      }
    },
    'education.education.api.get_course_schedule_for_student': {
      message: [
        {
          name: 'SCH-001',
          title: 'Math 101',
          instructor: 'Dr. Smith',
          room: 'Room 101',
          schedule_date: '2024-01-15',
          from_time: '09:00:00',
          to_time: '10:30:00',
          class_schedule_color: '#4F46E5',
        },
        {
          name: 'SCH-002',
          title: 'Physics 201',
          instructor: 'Dr. Johnson',
          room: 'Room 202',
          schedule_date: '2024-01-15',
          from_time: '11:00:00',
          to_time: '12:30:00',
          class_schedule_color: '#10B981',
        },
        {
          name: 'SCH-003',
          title: 'CS 301',
          instructor: 'Prof. Williams',
          room: 'Lab 3',
          schedule_date: '2024-01-16',
          from_time: '14:00:00',
          to_time: '16:00:00',
          class_schedule_color: '#F59E0B',
        },
      ]
    },
    'education.education.api.get_student_programs': {
      message: [
        { program: 'Computer Science' },
        { program: 'Data Science' },
      ]
    },
    'education.education.api.get_student_invoices': {
      message: {
        print_format: 'Standard',
        invoices: [
          {
            name: 'INV-001',
            program: 'Computer Science',
            status: 'Paid',
            payment_date: '2024-01-10',
            due_date: '2024-01-15',
            amount: 5000,
            invoice: 'SI-2024-001',
          },
          {
            name: 'INV-002',
            program: 'Computer Science',
            status: 'Unpaid',
            payment_date: '',
            due_date: '2024-02-15',
            amount: 3000,
            invoice: 'SI-2024-002',
          },
        ]
      }
    },
    'education.education.api.get_student_attendance': {
      message: [
        { name: 'ATT-001', status: 'Present', date: '2024-01-15' },
        { name: 'ATT-002', status: 'Absent', date: '2024-01-16' },
        { name: 'ATT-003', status: 'Leave', date: '2024-01-17' },
      ]
    },
    'education.education.api.apply_leave': {
      message: { success: true }
    },
    'education.education.api.get_school_abbr_logo': {
      message: { abbr: 'EDU', logo: '/favicon.png' }
    },
    'education.education.billing.get_payment_options': {
      message: {
        key: 'rzp_test_1234567890',
        amount: 5000,
        currency: 'INR',
      }
    },
    'education.education.billing.handle_payment_success': {
      message: { success: true }
    },
    'education.education.billing.handle_payment_failure': {
      message: { success: false }
    },
  }

  return mockResponses[url] || { message: null }
}
