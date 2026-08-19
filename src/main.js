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
  console.log('Mock API call:', options.url, options.params)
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

// ============================================================
// COMPLETE MOCK DATA - Escola Virtual
// ============================================================

// Helper: generate dates relative to today
function getRelativeDate(daysOffset) {
  const d = new Date()
  d.setDate(d.getDate() + daysOffset)
  return d.toISOString().split('T')[0]
}

const TODAY = getRelativeDate(0)
const YESTERDAY = getRelativeDate(-1)
const TOMORROW = getRelativeDate(1)
const IN_3_DAYS = getRelativeDate(3)
const IN_7_DAYS = getRelativeDate(7)
const IN_14_DAYS = getRelativeDate(14)
const IN_30_DAYS = getRelativeDate(30)
const LAST_WEEK_1 = getRelativeDate(-7)
const LAST_WEEK_2 = getRelativeDate(-6)
const LAST_WEEK_3 = getRelativeDate(-5)
const LAST_WEEK_4 = getRelativeDate(-4)
const LAST_WEEK_5 = getRelativeDate(-3)
const LAST_WEEK_6 = getRelativeDate(-2)

// Complete student info with ALL fields
const MOCK_STUDENT_INFO = {
  name: 'EDU-STU-2024-00001',
  student_name: 'Maria Silva',
  student_email_id: 'maria.silva@escola.com',
  image: '',
  program: 'Ensino Medio - 3a Serie',
  current_program: { program: 'Ensino Medio - 3a Serie' },
  student_groups: ['3A', '3B'],
  student_mobile_number: '(11) 99876-5432',
  joining_date: '2022-02-01',
  date_of_birth: '2006-05-15',
  first_name: 'Maria',
  middle_name: '',
  last_name: 'Silva',
  email_id: 'maria.silva@escola.com',
  blood_group: 'O+',
  gender: 'Feminino',
  nationality: 'Brasileira',
  address_line_1: 'Rua das Flores, 123',
  address_line_2: 'Apt 42',
  city: 'Sao Paulo',
  state: 'SP',
  country: 'Brasil',
  pincode: '01234-567',
}

// Full schedule for the current week and next week
function generateSchedule() {
  const schedules = []
  const classes = [
    { title: 'Matematica', instructor: 'Prof. Carlos Souza', room: 'Sala 101', color: '#4F46E5' },
    { title: 'Portugues', instructor: 'Profa. Ana Lima', room: 'Sala 102', color: '#10B981' },
    { title: 'Fisica', instructor: 'Prof. Roberto Mendes', room: 'Lab Ciencias', color: '#F59E0B' },
    { title: 'Quimica', instructor: 'Profa. Fernanda Costa', room: 'Lab Quimica', color: '#EF4444' },
    { title: 'Historia', instructor: 'Prof. Paulo Ferreira', room: 'Sala 103', color: '#8B5CF6' },
    { title: 'Geografia', instructor: 'Profa. Lucia Santos', room: 'Sala 104', color: '#06B6D4' },
    { title: 'Ingles', instructor: 'Prof. Michael Brown', room: 'Sala 105', color: '#EC4899' },
    { title: 'Educacao Fisica', instructor: 'Prof. Jorge Almeida', room: 'Quadra', color: '#84CC16' },
    { title: 'Artes', instructor: 'Profa. Camila Rocha', room: 'Sala de Arte', color: '#F97316' },
    { title: 'Filosofia', instructor: 'Prof. Dr. Eduardo Pinto', room: 'Sala 106', color: '#6366F1' },
  ]

  const times = [
    { from: '07:30:00', to: '08:20:00' },
    { from: '08:20:00', to: '09:10:00' },
    { from: '09:30:00', to: '10:20:00' },
    { from: '10:20:00', to: '11:10:00' },
    { from: '11:10:00', to: '12:00:00' },
    { from: '14:00:00', to: '14:50:00' },
    { from: '14:50:00', to: '15:40:00' },
    { from: '16:00:00', to: '16:50:00' },
  ]

  // Generate schedule for last week, this week, and next week
  const daysToShow = [
    LAST_WEEK_1, LAST_WEEK_2, LAST_WEEK_3, LAST_WEEK_4, LAST_WEEK_5, LAST_WEEK_6,
    TODAY, TOMORROW, IN_3_DAYS, IN_7_DAYS, IN_14_DAYS,
  ]

  let id = 1
  daysToShow.forEach((date, dayIndex) => {
    const dayOfWeek = new Date(date).getDay()
    if (dayOfWeek === 0 || dayOfWeek === 6) return // Skip weekends

    // 4-6 classes per day
    const numClasses = 4 + (dayIndex % 3)
    for (let i = 0; i < numClasses && i < classes.length; i++) {
      const classInfo = classes[(dayIndex + i) % classes.length]
      const time = times[i % times.length]
      schedules.push({
        name: `SCH-${String(id).padStart(3, '0')}`,
        title: classInfo.title,
        instructor: classInfo.instructor,
        room: classInfo.room,
        schedule_date: date,
        from_time: time.from,
        to_time: time.to,
        class_schedule_color: classInfo.color,
      })
      id++
    }
  })

  return schedules
}

// Assessment results - grades for different subjects
const MOCK_ASSESSMENT_RESULTS = [
  // Matematica
  { name: 'AR-001', student_group: '3A', course: 'Matematica', assessment_group: 'Prova 1', total_score: 85, maximum_score: 100, grade: 'A' },
  { name: 'AR-002', student_group: '3A', course: 'Matematica', assessment_group: 'Prova 2', total_score: 78, maximum_score: 100, grade: 'B+' },
  { name: 'AR-003', student_group: '3A', course: 'Matematica', assessment_group: 'Trabalho', total_score: 90, maximum_score: 100, grade: 'A' },
  { name: 'AR-004', student_group: '3A', course: 'Matematica', assessment_group: 'Prova Final', total_score: 82, maximum_score: 100, grade: 'A' },
  // Portugues
  { name: 'AR-005', student_group: '3A', course: 'Portugues', assessment_group: 'Prova 1', total_score: 72, maximum_score: 100, grade: 'B' },
  { name: 'AR-006', student_group: '3A', course: 'Portugues', assessment_group: 'Prova 2', total_score: 88, maximum_score: 100, grade: 'A' },
  { name: 'AR-007', student_group: '3A', course: 'Portugues', assessment_group: 'Redacao', total_score: 95, maximum_score: 100, grade: 'A+' },
  { name: 'AR-008', student_group: '3A', course: 'Portugues', assessment_group: 'Prova Final', total_score: 80, maximum_score: 100, grade: 'A' },
  // Fisica
  { name: 'AR-009', student_group: '3A', course: 'Fisica', assessment_group: 'Prova 1', total_score: 68, maximum_score: 100, grade: 'B-' },
  { name: 'AR-010', student_group: '3A', course: 'Fisica', assessment_group: 'Prova 2', total_score: 75, maximum_score: 100, grade: 'B' },
  { name: 'AR-011', student_group: '3A', course: 'Fisica', assessment_group: 'Laboratorio', total_score: 92, maximum_score: 100, grade: 'A' },
  { name: 'AR-012', student_group: '3A', course: 'Fisica', assessment_group: 'Prova Final', total_score: 70, maximum_score: 100, grade: 'B' },
  // Quimica
  { name: 'AR-013', student_group: '3A', course: 'Quimica', assessment_group: 'Prova 1', total_score: 80, maximum_score: 100, grade: 'A' },
  { name: 'AR-014', student_group: '3A', course: 'Quimica', assessment_group: 'Prova 2', total_score: 85, maximum_score: 100, grade: 'A' },
  { name: 'AR-015', student_group: '3A', course: 'Quimica', assessment_group: 'Laboratorio', total_score: 88, maximum_score: 100, grade: 'A' },
  { name: 'AR-016', student_group: '3A', course: 'Quimica', assessment_group: 'Prova Final', total_score: 83, maximum_score: 100, grade: 'A' },
  // Historia
  { name: 'AR-017', student_group: '3A', course: 'Historia', assessment_group: 'Prova 1', total_score: 90, maximum_score: 100, grade: 'A' },
  { name: 'AR-018', student_group: '3A', course: 'Historia', assessment_group: 'Prova 2', total_score: 87, maximum_score: 100, grade: 'A' },
  { name: 'AR-019', student_group: '3A', course: 'Historia', assessment_group: 'Monografia', total_score: 95, maximum_score: 100, grade: 'A+' },
  { name: 'AR-020', student_group: '3A', course: 'Historia', assessment_group: 'Prova Final', total_score: 91, maximum_score: 100, grade: 'A' },
  // Geografia
  { name: 'AR-021', student_group: '3A', course: 'Geografia', assessment_group: 'Prova 1', total_score: 76, maximum_score: 100, grade: 'B+' },
  { name: 'AR-022', student_group: '3A', course: 'Geografia', assessment_group: 'Prova 2', total_score: 82, maximum_score: 100, grade: 'A' },
  { name: 'AR-023', student_group: '3A', course: 'Geografia', assessment_group: 'Relatorio', total_score: 88, maximum_score: 100, grade: 'A' },
  { name: 'AR-024', student_group: '3A', course: 'Geografia', assessment_group: 'Prova Final', total_score: 79, maximum_score: 100, grade: 'B+' },
  // Ingles
  { name: 'AR-025', student_group: '3A', course: 'Ingles', assessment_group: 'Prova 1', total_score: 92, maximum_score: 100, grade: 'A' },
  { name: 'AR-026', student_group: '3A', course: 'Ingles', assessment_group: 'Prova 2', total_score: 94, maximum_score: 100, grade: 'A+' },
  { name: 'AR-027', student_group: '3A', course: 'Ingles', assessment_group: 'Oral', total_score: 88, maximum_score: 100, grade: 'A' },
  { name: 'AR-028', student_group: '3A', course: 'Ingles', assessment_group: 'Prova Final', total_score: 90, maximum_score: 100, grade: 'A' },
]

// Invoices
const MOCK_INVOICES = [
  {
    name: 'INV-2024-001',
    program: 'Ensino Medio - 3a Serie',
    status: 'Paid',
    payment_date: getRelativeDate(-30),
    due_date: getRelativeDate(-15),
    amount: 1250.00,
    invoice: 'NF-2024-0001',
  },
  {
    name: 'INV-2024-002',
    program: 'Ensino Medio - 3a Serie',
    status: 'Paid',
    payment_date: getRelativeDate(-10),
    due_date: getRelativeDate(-5),
    amount: 890.50,
    invoice: 'NF-2024-0002',
  },
  {
    name: 'INV-2024-003',
    program: 'Ensino Medio - 3a Serie',
    status: 'Unpaid',
    payment_date: '',
    due_date: IN_7_DAYS,
    amount: 1100.00,
    invoice: 'NF-2024-0003',
  },
  {
    name: 'INV-2024-004',
    program: 'Ensino Medio - 3a Serie',
    status: 'Overdue',
    payment_date: '',
    due_date: getRelativeDate(-3),
    amount: 750.00,
    invoice: 'NF-2024-0004',
  },
  {
    name: 'INV-2024-005',
    program: 'Ensino Medio - 3a Serie',
    status: 'Paid',
    payment_date: getRelativeDate(-60),
    due_date: getRelativeDate(-45),
    amount: 2200.00,
    invoice: 'NF-2024-0005',
  },
]

// Attendance records for last 2 weeks
function generateAttendance() {
  const attendance = []
  let id = 1
  const statuses = ['Present', 'Present', 'Present', 'Present', 'Present', 'Present', 'Absent', 'Leave']

  for (let i = 14; i >= 0; i--) {
    const date = getRelativeDate(-i)
    const dayOfWeek = new Date(date).getDay()
    if (dayOfWeek === 0 || dayOfWeek === 6) continue

    attendance.push({
      name: `ATT-${String(id).padStart(3, '0')}`,
      status: statuses[i % statuses.length],
      date: date,
    })
    id++
  }
  return attendance
}

function getMockData(url, params = {}) {
  const mockResponses = {
    'login': { message: 'Logged in' },
    'logout': { message: 'Logged out' },

    'education.education.api.get_user_info': {
      message: {
        name: 'Administrator',
        full_name: 'Maria Silva',
        user_image: '',
        email: 'maria.silva@escola.com',
      }
    },

    'education.education.api.get_student_info': {
      message: { ...MOCK_STUDENT_INFO }
    },

    'education.education.api.get_course_schedule_for_student': {
      message: generateSchedule()
    },

    'education.education.api.get_student_programs': {
      message: [
        { program: 'Ensino Medio - 3a Serie' },
      ]
    },

    'education.education.api.get_student_invoices': {
      message: {
        print_format: 'Standard',
        invoices: MOCK_INVOICES,
      }
    },

    'education.education.api.get_student_attendance': {
      message: generateAttendance()
    },

    'education.education.api.apply_leave': {
      message: { success: true }
    },

    'education.education.api.get_school_abbr_logo': {
      message: {
        name: 'Escola Virtual',
        abbr: 'EV',
        logo: '/favicon.png'
      }
    },

    'education.education.billing.get_payment_options': {
      message: {
        key: 'rzp_test_1234567890',
        amount: 110000,
        currency: 'BRL',
      }
    },

    'education.education.billing.handle_payment_success': {
      message: { success: true }
    },

    'education.education.billing.handle_payment_failure': {
      message: { success: false }
    },

    // Handle createListResource for Assessment Result doctype
    'frappe.client.get_list': {
      message: MOCK_ASSESSMENT_RESULTS,
    },
    'frappe.client.get_count': {
      message: MOCK_ASSESSMENT_RESULTS.length,
    },
  }

  // Check if this is a doctype query for Assessment Result
  if (params && params.doctype === 'Assessment Result') {
    let results = [...MOCK_ASSESSMENT_RESULTS]

    // Apply filters if present
    if (params.filters) {
      if (params.filters.student) {
        // Filter by student (all results for this demo)
      }
      if (params.filters.program) {
        results = results.filter(r => true) // All match for demo
      }
    }

    // Apply field selection
    if (params.fields && params.fields.length > 0) {
      results = results.map(r => {
        const filtered = {}
        params.fields.forEach(f => {
          if (r.hasOwnProperty(f)) filtered[f] = r[f]
        })
        return filtered
      })
    }

    return { message: results }
  }

  return mockResponses[url] || { message: null }
}
