<template>
    <div>
        <h2>Tareas de {{ projectName }}</h2>
        <form @submit.prevent="addTask">
            <input v-model="title" placeholder="Título" />
            <input v-model="dueDate" type="date" />
            <button>Agregar Tarea</button>
        </form>

        <ul>
            <li v-for="t in tasks" :key="t.id">
                {{ t.title }} — {{ t.estado }}
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api/api'

const route = useRoute()
const tasks = ref([])
const projectName = ref('')
const title = ref('')
const dueDate = ref('')

async function fetchTasks() {
    const pid = route.params.id
    const { data } = await api.get(`/projects/${pid}/tasks`)
    tasks.value = data
    // obtén el nombre del proyecto
    const projects = await api.get('/projects')
    projectName.value = projects.data.find(p => p.id == pid)?.name || ''
}

async function addTask() {
    const pid = route.params.id
    await api.post('/tasks', {
        project_id: pid,
        title: title.value,
        fecha_vencimiento: dueDate.value
    })
    title.value = ''
    dueDate.value = ''
    fetchTasks()
}

onMounted(fetchTasks)
</script>
