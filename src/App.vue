<script setup>
import { ref, computed, onMounted } from 'vue'
import api from './api/api'

const projects = ref([])
const newProject = ref('')
const newTask = ref({
  title: '',
  due_date: '',
  project_id: '',
  description: '',
  priority: '',
  status: ''
})
const taskToEdit = ref(null)
const errorMsg = ref('')

const filterText = ref('')
const filterStatus = ref('')

async function loadProjects() {
  try {
    const { data } = await api.get('/api/projects')
    projects.value = data.map(p => ({
      ...p,
      tasks: Array.isArray(p.tasks) ? p.tasks.filter(t => t !== null) : []
    }))
  } catch (err) {
    console.error('Error cargando proyectos:', err)
    errorMsg.value = 'No se pudieron cargar los proyectos'
  }
}

const filteredProjects = computed(() => {
  return projects.value
    .map(p => ({
      ...p,
      tasks: p.tasks.filter(t => {
        const matchesText = t.title.toLowerCase().includes(filterText.value.toLowerCase())
        const matchesStatus = filterStatus.value ? t.status === filterStatus.value : true
        return matchesText && matchesStatus
      })
    }))
    .filter(p => p.tasks.length > 0)
})

async function addProject() {
  if (!newProject.value.trim()) return
  try {
    await api.post('/api/projects', { name: newProject.value })
    newProject.value = ''
    await loadProjects()
  } catch (err) {
    console.error('Error agregando proyecto:', err)
    errorMsg.value = err.response?.data?.error || 'Error agregando proyecto'
  }
}

async function saveTask() {
  if (!newTask.value.title || !newTask.value.due_date) {
    errorMsg.value = 'Titulo y fecha de vencimiento son obligatorios'
    return
  }

  try {
    if (taskToEdit.value) {
      await api.put(`/api/tasks/${taskToEdit.value.id}`, newTask.value)
      taskToEdit.value = null
    } else {
      await api.post('/api/tasks', newTask.value)
    }
    newTask.value = { title: '', due_date: '', project_id: '', description: '', priority: '', status: '' }
    await loadProjects()
    errorMsg.value = ''
  } catch (err) {
    console.error('Error guardando tarea:', err)
    errorMsg.value = err.response?.data?.error || 'Error guardando tarea'
  }
}

function startEditTask(task) {
  taskToEdit.value = task
  newTask.value = { ...task }
}

function cancelEdit() {
  taskToEdit.value = null
  newTask.value = { title: '', due_date: '', project_id: '', description: '', priority: '', status: '' }
}

async function deleteTask(taskId) {
  try {
    await api.delete(`/api/tasks/${taskId}`)
    await loadProjects()
  } catch (err) {
    console.error('Error eliminando tarea:', err)
    errorMsg.value = err.response?.data?.error || 'Error eliminando tarea'
  }
}

onMounted(loadProjects)
</script>

<template>
  <main class="p-4">
    <h1>Gestor de Proyectos y Tareas</h1>

    <section>
      <h2>Filtros</h2>
      <input v-model="filterText" placeholder="Buscar por título" />
      <select v-model="filterStatus">
        <option value="">Todos los estados</option>
        <option value="pendiente">Pendiente</option>
        <option value="en progreso">En progreso</option>
        <option value="completada">Completada</option>
      </select>
    </section>

    <section>
      <h2>Nuevo Proyecto</h2>
      <input v-model="newProject" placeholder="Nombre del proyecto" />
      <button @click="addProject">Agregar</button>
    </section>

    <section>
      <h2>{{ taskToEdit ? 'Editar Tarea' : 'Nueva Tarea' }}</h2>
      <input v-model="newTask.title" placeholder="Título" />
      <input v-model="newTask.description" placeholder="Descripción" />
      <input type="date" v-model="newTask.due_date" />
      <select v-model.number="newTask.project_id">
        <option disabled value="">Selecciona proyecto</option>
        <option v-for="p in projects" :key="p.id" :value="p.id">{{ p.name }}</option>
      </select>
      <select v-model="newTask.priority">
        <option disabled value="">Selecciona prioridad</option>
        <option value="baja">Baja</option>
        <option value="media">Media</option>
        <option value="alta">Alta</option>
      </select>
      <select v-model="newTask.status">
        <option disabled value="">Selecciona estado</option>
        <option value="pendiente">Pendiente</option>
        <option value="en progreso">En progreso</option>
        <option value="completada">Completada</option>
      </select>

      <button @click="saveTask">{{ taskToEdit ? 'Actualizar' : 'Agregar' }}</button>
      <button v-if="taskToEdit" @click="cancelEdit">Cancelar</button>
    </section>

    <p v-if="errorMsg" style="color:red;">{{ errorMsg }}</p>

    <section v-for="p in filteredProjects" :key="p.id" style="margin-top:1rem;">
      <h3>{{ p.name }}</h3>
      <ul>
        <li v-for="t in p.tasks" :key="t.id" :class="{ completed: t.status === 'completada' }">
          <div><strong>{{ t.title }}</strong></div>
          <div>{{ t.description }}</div>
          <div>Vence: {{ t.due_date }} | Prioridad: {{ t.priority }} | Estado: {{ t.status }}</div>
          <div>
            <button class="edit" @click="startEditTask(t)">Editar</button>
            <button class="delete" @click="deleteTask(t.id)">Eliminar</button>
          </div>
        </li>
      </ul>
      <p v-if="!p.tasks.length">No hay tareas que coincidan con el filtro</p>
    </section>
  </main>
</template>

<style scoped>
main {
  max-width: 600px;
  margin: auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 1rem;
  font-weight: 800;
}

section {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  margin: 0.25rem;
}

.edit {
  background-color: white;
  color: black;
}

.delete {
  background-color: red;
  color: white;
}

input,
select {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin: 0.25rem;
}

ul {
  list-style-type: none;
  padding: 0;
}

.completed {
  background-color: #00AC00;
}

li {
  background: #2EC5FE;
  margin: 0.5rem 0;
  padding: 0.5rem;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
}
</style>
