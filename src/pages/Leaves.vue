<template>
  <div class="p-5 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Meus Atestados</h1>
      <Button variant="solid" label="+ Novo Atestado" @click="showNewLeave = true" />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
        <div class="text-sm text-gray-500">Atestados Aprovados</div>
        <div class="text-2xl font-bold text-green-600">3</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
        <div class="text-sm text-gray-500">Pendentes</div>
        <div class="text-2xl font-bold text-yellow-600">1</div>
      </div>
      <div class="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
        <div class="text-sm text-gray-500">Rejeitados</div>
        <div class="text-2xl font-bold text-red-600">0</div>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Inicio</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Fim</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dias</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Motivo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="leave in leaves" :key="leave.name" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ leave.type }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ leave.from_date }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ leave.to_date }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ leave.total_days }}</td>
            <td class="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{{ leave.reason }}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="{
                  'bg-green-100 text-green-800': leave.status === 'Aprovado',
                  'bg-yellow-100 text-yellow-800': leave.status === 'Pendente',
                  'bg-red-100 text-red-800': leave.status === 'Rejeitado'
                }">
                {{ leave.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Dialog v-model="showNewLeave" :options="{ title: 'Solicitar Atestado', size: 'lg' }">
      <template #body-content>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tipo de Atestado</label>
            <select v-model="newLeave.type" class="w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="Medico">Medico</option>
              <option value="Odontologico">Odontologico</option>
              <option value="Psicologico">Psicologico</option>
              <option value="Outro">Outro</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Data Inicio</label>
              <input v-model="newLeave.from_date" type="date" class="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Data Fim</label>
              <input v-model="newLeave.to_date" type="date" class="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Motivo</label>
            <textarea v-model="newLeave.reason" rows="3" class="w-full border border-gray-300 rounded-md px-3 py-2" placeholder="Descreva o motivo do atestado..."></textarea>
          </div>
        </div>
      </template>
      <template #actions>
        <div class="flex justify-end gap-2">
          <Button @click="showNewLeave = false" label="Cancelar" />
          <Button variant="solid" @click="submitLeave" label="Enviar Solicitacao" />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Button, Dialog } from 'frappe-ui'
import { createToast } from '@/utils'

const showNewLeave = ref(false)

const leaves = ref([
  { name: 'L-001', type: 'Medico', from_date: '2026-08-10', to_date: '2026-08-10', total_days: 1, reason: 'Consulta medica de rotina', status: 'Aprovado' },
  { name: 'L-002', type: 'Odontologico', from_date: '2026-08-05', to_date: '2026-08-05', total_days: 1, reason: 'Tratamento dentario', status: 'Aprovado' },
  { name: 'L-003', type: 'Medico', from_date: '2026-07-28', to_date: '2026-07-29', total_days: 2, reason: 'Gastrite aguda', status: 'Aprovado' },
  { name: 'L-004', type: 'Psicologico', from_date: '2026-08-18', to_date: '2026-08-18', total_days: 1, reason: 'Sessao de acompanhamento psicologico', status: 'Pendente' },
])

const newLeave = ref({
  type: 'Medico',
  from_date: '',
  to_date: '',
  reason: '',
})

function submitLeave() {
  if (!newLeave.value.from_date || !newLeave.value.to_date || !newLeave.value.reason) {
    createToast({ title: 'Preencha todos os campos', icon: 'x', iconClasses: 'text-red-600' })
    return
  }
  
  leaves.value.unshift({
    name: `L-${String(leaves.value.length + 1).padStart(3, '0')}`,
    type: newLeave.value.type,
    from_date: newLeave.value.from_date,
    to_date: newLeave.value.to_date,
    total_days: 1,
    reason: newLeave.value.reason,
    status: 'Pendente'
  })
  
  showNewLeave.value = false
  newLeave.value = { type: 'Medico', from_date: '', to_date: '', reason: '' }
  createToast({ title: 'Solicitacao enviada com sucesso!', icon: 'check', iconClasses: 'text-green-600' })
}
</script>
