import api from './api'
import {  } from '../models/Task'

const base = ''
const path = '/Tasks'

function mapTask(src) {
  return {
    id: src.id,
    title: src.title,
    description: src.description,
    status: src.status,
    dueDate: src.dueDate ? new Date(src.dueDate) : null,
    createTime: src.createTime ? new Date(src.createTime) : null,
    updateTime: src.updateTime ? new Date(src.updateTime) : null,
    deleteTime: src.deleteTime ? new Date(src.deleteTime) : null,
  }
}

export async function getAllTasks() {
  const res = await api.request(`${base}${path}`)
  if (Array.isArray(res)) return res.map(mapTask)
  return []
}

export async function filterTasks(filters = {}) {
  const params = []
  if (filters.status !== undefined && filters.status !== null && String(filters.status) !== '') params.push(`status=${encodeURIComponent(filters.status)}`)
  if (filters.dueDate) params.push(`dueDate=${encodeURIComponent(filters.dueDate)}`)
  const qs = params.length ? `?${params.join('&')}` : ''
  const res = await api.request(`${base}${path}/filter${qs}`)
  if (Array.isArray(res)) return res.map(mapTask)
  return []
}

export async function getTask(id) {
  const res = await api.request(`${base}${path}/${id}`)
  return mapTask(res)
}

export async function createTask(task) {
  const body = {
    id: task.id ?? 0,
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString() : null,
  }
  return api.request(`${base}${path}`, { method: 'POST', body })
}

export async function updateTask(id, task) {
  const body = {
    id: id,
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString() : null,
  }
  return api.request(`${base}${path}`, { method: 'PUT', body })
}

export async function deleteTask(id) {
  return api.request(`${base}${path}/${id}`, { method: 'DELETE' })
}

export default {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
}
