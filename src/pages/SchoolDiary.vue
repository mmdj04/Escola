<template>
  <div class="p-5 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Diario Escolar</h1>
      <Button variant="solid" label="+ Nova Nota" @click="showNewNote = true" />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
        <div class="text-sm text-gray-500">Total de Notas</div>
        <div class="text-2xl font-bold text-blue-600">{{ notes.length }}</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
        <div class="text-sm text-gray-500">Lembretes</div>
        <div class="text-2xl font-bold text-green-600">2</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
        <div class="text-sm text-gray-500">Tarefas</div>
        <div class="text-2xl font-bold text-purple-600">3</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-orange-500">
        <div class="text-sm text-gray-500">Eventos</div>
        <div class="text-2xl font-bold text-orange-600">1</div>
      </div>
    </div>

    <div class="flex gap-2 mb-4">
      <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat"
        class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
        :class="selectedCategory === cat ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'">
        {{ cat }}
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="note in filteredNotes" :key="note.name"
        class="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow cursor-pointer"
        :class="borderColorClass(note.category)">
        <div class="flex items-start justify-between mb-2">
          <span class="px-2 py-1 text-xs font-medium rounded-full"
            :class="categoryBadgeClass(note.category)">
            {{ note.category }}
          </span>
          <span class="text-xs text-gray-400">{{ note.date }}</span>
        </div>
        <h3 class="font-semibold text-gray-900 mb-2">{{ note.title }}</h3>
        <p class="text-sm text-gray-600 mb-3">{{ note.content }}</p>
        <div v-if="note.subject" class="flex items-center gap-2 text-xs text-gray-500">
          <span class="bg-gray-100 px-2 py-1 rounded">{{ note.subject }}</span>
          <span v-if="note.professor" class="text-gray-400">• {{ note.professor }}</span>
        </div>
      </div>
    </div>

    <Dialog v-model="showNewNote" :options="{ title: 'Nova Nota', size: 'lg' }">
      <template #body-content>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
            <select v-model="newNote.category" class="w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="Lembrete">Lembrete</option>
              <option value="Tarefa">Tarefa</option>
              <option value="Evento">Evento</option>
              <option value="Anotacao">Anotacao</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Titulo</label>
            <input v-model="newNote.title" type="text" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Titulo da nota..." />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Conteudo</label>
            <textarea v-model="newNote.content" rows="4" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Escreva sua anotacao..."></textarea>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Disciplina (opcional)</label>
              <input v-model="newNote.subject" type="text" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Ex: Matematica" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Professor (opcional)</label>
              <input v-model="newNote.professor" type="text" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Ex: Prof. Carlos" />
            </div>
          </div>
        </div>
      </template>
      <template #actions>
        <div class="flex justify-end gap-2">
          <Button @click="showNewNote = false" label="Cancelar" />
          <Button variant="solid" @click="submitNote" label="Salvar Nota" />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Button, Dialog } from 'frappe-ui'
import { createToast } from '@/utils'

const showNewNote = ref(false)
const selectedCategory = ref('Todas')
const categories = ['Todas', 'Lembrete', 'Tarefa', 'Evento', 'Anotacao']

const notes = ref([
  { name: 'N-001', category: 'Tarefa', title: 'Trabalho de Matematica', content: 'Entregar exercicios 1 a 10 da pagina 45. Prazo: sexta-feira.', subject: 'Matematica', professor: 'Prof. Carlos Souza', date: '2026-08-18' },
  { name: 'N-002', category: 'Lembrete', title: 'Prova de Portugues', content: 'Prova amanha as 08h. Estudar interpretacao de texto e gramatica.', subject: 'Portugues', professor: 'Profa. Ana Lima', date: '2026-08-17' },
  { name: 'N-003', category: 'Evento', title: 'Feira de Ciencias', content: 'Feira de ciencias na proxima terca-feira. Apresentar projeto de Fisica.', subject: 'Fisica', professor: 'Prof. Roberto Mendes', date: '2026-08-16' },
  { name: 'N-004', category: 'Anotacao', title: 'Aula de Historia', content: 'Revolucao Industrial - principais inventores e suas maquinas. Estudar para prova.', subject: 'Historia', professor: 'Prof. Paulo Ferreira', date: '2026-08-15' },
  { name: 'N-005', category: 'Tarefa', title: 'Relatorio de Quimica', content: 'Escrever relatorio sobre a experiencia de laboratorio de titulacao.', subject: 'Quimica', professor: 'Profa. Fernanda Costa', date: '2026-08-14' },
  { name: 'N-006', category: 'Lembrete', title: 'Reuniao de Pais', content: 'Reuniao com professores na quarta-feira as 19h. Pais devem comparecer.', subject: '', professor: '', date: '2026-08-13' },
])

const newNote = ref({
  category: 'Anotacao',
  title: '',
  content: '',
  subject: '',
  professor: '',
})

const filteredNotes = computed(() => {
  if (selectedCategory.value === 'Todas') return notes.value
  return notes.value.filter(n => n.category === selectedCategory.value)
})

function borderColorClass(category) {
  const classes = {
    'Lembrete': 'border-l-4 border-yellow-400',
    'Tarefa': 'border-l-4 border-blue-400',
    'Evento': 'border-l-4 border-green-400',
    'Anotacao': 'border-l-4 border-purple-400',
  }
  return classes[category] || ''
}

function categoryBadgeClass(category) {
  const classes = {
    'Lembrete': 'bg-yellow-100 text-yellow-800',
    'Tarefa': 'bg-blue-100 text-blue-800',
    'Evento': 'bg-green-100 text-green-800',
    'Anotacao': 'bg-purple-100 text-purple-800',
  }
  return classes[category] || 'bg-gray-100 text-gray-800'
}

function submitNote() {
  if (!newNote.value.title || !newNote.value.content) {
    createToast({ title: 'Preencha titulo e conteudo', icon: 'x', iconClasses: 'text-red-600' })
    return
  }
  
  notes.value.unshift({
    name: `N-${String(notes.value.length + 1).padStart(3, '0')}`,
    category: newNote.value.category,
    title: newNote.value.title,
    content: newNote.value.content,
    subject: newNote.value.subject,
    professor: newNote.value.professor,
    date: new Date().toISOString().split('T')[0],
  })
  
  showNewNote.value = false
  newNote.value = { category: 'Anotacao', title: '', content: '', subject: '', professor: '' }
  createToast({ title: 'Nota salva com sucesso!', icon: 'check', iconClasses: 'text-green-600' })
}
</script>
