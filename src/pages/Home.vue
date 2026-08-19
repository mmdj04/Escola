<template>
  <div class="p-5 space-y-6">
    <h1 class="text-2xl font-bold text-gray-900">Bem-vindo, {{ studentInfo.student_name }}!</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
        <div class="text-sm text-gray-500">Programa</div>
        <div class="text-lg font-semibold text-gray-900">{{ currentProgram.program }}</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
        <div class="text-sm text-gray-500">Turma</div>
        <div class="text-lg font-semibold text-gray-900">{{ studentGroups.map(g => g.label).join(', ') }}</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
        <div class="text-sm text-gray-500">Presença Hoje</div>
        <div class="text-lg font-semibold text-green-600">Presente</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-orange-500">
        <div class="text-sm text-gray-500">Faturas Pendentes</div>
        <div class="text-lg font-semibold text-red-600">2</div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow p-5">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Próximas Aulas</h2>
        <div class="space-y-3">
          <div v-for="aula in proximasAulas" :key="aula.name" class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div class="w-2 h-10 rounded" :style="{ backgroundColor: aula.color }"></div>
            <div class="flex-1">
              <div class="font-medium text-gray-900">{{ aula.title }}</div>
              <div class="text-sm text-gray-500">{{ aula.instructor }} • {{ aula.room }}</div>
            </div>
            <div class="text-right text-sm text-gray-600">
              <div>{{ aula.date }}</div>
              <div>{{ aula.from_time }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-5">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Desempenho nas Notas</h2>
        <div class="space-y-3">
          <div v-for="nota in notasResumo" :key="nota.disciplina" class="flex items-center gap-3">
            <div class="w-32 text-sm text-gray-700">{{ nota.disciplina }}</div>
            <div class="flex-1 bg-gray-200 rounded-full h-3">
              <div class="h-3 rounded-full" :class="nota.cor" :style="{ width: nota.porcentagem + '%' }"></div>
            </div>
            <div class="w-12 text-sm font-medium text-gray-900 text-right">{{ nota.nota }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow p-5">
      <h2 class="text-lg font-semibold text-gray-900 mb-4">Calendário da Semana</h2>
      <Calendar :events="eventosCalendario" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Calendar from '@/components/Calendar.vue'
import { studentStore } from '@/stores/student'

const { getStudentInfo, getCurrentProgram, getStudentGroups } = studentStore()

const studentInfo = getStudentInfo().value
const currentProgram = getCurrentProgram().value
const studentGroups = getStudentGroups().value

const proximasAulas = [
  { name: '1', title: 'Matematica', instructor: 'Prof. Carlos Souza', room: 'Sala 101', date: 'Hoje', from_time: '07:30', color: '#4F46E5' },
  { name: '2', title: 'Portugues', instructor: 'Profa. Ana Lima', room: 'Sala 102', date: 'Hoje', from_time: '08:20', color: '#10B981' },
  { name: '3', title: 'Fisica', instructor: 'Prof. Roberto Mendes', room: 'Lab Ciencias', date: 'Hoje', from_time: '09:30', color: '#F59E0B' },
  { name: '4', title: 'Quimica', instructor: 'Profa. Fernanda Costa', room: 'Lab Quimica', date: 'Amanha', from_time: '07:30', color: '#EF4444' },
]

const notasResumo = [
  { disciplina: 'Matematica', nota: '85', porcentagem: 85, cor: 'bg-blue-500' },
  { disciplina: 'Portugues', nota: '83', porcentagem: 83, cor: 'bg-green-500' },
  { disciplina: 'Fisica', nota: '76', porcentagem: 76, cor: 'bg-yellow-500' },
  { disciplina: 'Quimica', nota: '84', porcentagem: 84, cor: 'bg-purple-500' },
  { disciplina: 'Historia', nota: '91', porcentagem: 91, cor: 'bg-indigo-500' },
  { disciplina: 'Geografia', nota: '81', porcentagem: 81, cor: 'bg-cyan-500' },
  { disciplina: 'Ingles', nota: '91', porcentagem: 91, cor: 'bg-pink-500' },
]

const eventosCalendario = [
  { title: 'Matematica', date: new Date().toISOString().split('T')[0], background_color: 'bg-blue-100' },
  { title: 'Portugues', date: new Date().toISOString().split('T')[0], background_color: 'bg-green-100' },
  { title: 'Fisica', date: new Date().toISOString().split('T')[0], background_color: 'bg-yellow-100' },
]
</script>
