import { createRouter, createWebHistory } from 'vue-router';
import ProjectsView from '../views/ProjectsView.vue';
import TasksView from '../views/TasksView.vue';

const routes = [
    { path: '/', component: ProjectsView },
    { path: '/projects/:id/tasks', component: TasksView, props: true }
];

export default createRouter({
    history: createWebHistory(),
    routes
});
