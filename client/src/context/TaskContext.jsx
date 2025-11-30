import React, { createContext, useContext } from 'react'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const getStatusText = (status) => {
    const n = Number(status)
    switch (n) {
      case 0:
        return 'To Do'
      case 1:
        return 'In Progress'
      case 2:
        return 'Done'
      default:
        return 'To Do'
    }
  }

  return (
    <TaskContext.Provider value={{ getStatusText }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider')
  return ctx
}

export default TaskContext
