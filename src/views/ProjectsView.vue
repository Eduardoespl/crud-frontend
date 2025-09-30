<template>
    <div>
        <h1>Proyectos</h1>
        <form @submit.prevent="addProject">
            <input v-model="newName" placeholder="Nuevo proyecto" />
            <button>Agregar</button>
        </form>

        <ul>
            <li v-for="p in projects" :key="p.id">
                <router-link :to="`/projects/${p.id}/tasks`">{{ p.name }}</router-link>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api/api'

const projects = ref([])
const newName = ref('')

async function fetchProjects() {
    const { data } = await api.get('/projects')
    projects.value = data
}

async function addProject() {
    if (!newName.value) return
    await api.post('/projects', { name: newName.value })
    newName.value = ''
    fetchProjects()
}

onMounted(fetchProjects)
</script>
