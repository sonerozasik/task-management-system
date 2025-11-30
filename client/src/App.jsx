import React from 'react'
import Header from './components/Header'
import TasksPage from './pages/TasksPage'
import { TaskProvider } from './context/TaskContext'

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <main className="max-w-7xl mx-auto p-6">
          <TasksPage />
        </main>
      </div>
    </TaskProvider>
  )
}
