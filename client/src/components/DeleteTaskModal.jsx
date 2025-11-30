import React from 'react'

export default function DeleteTaskModal({ task, open, onClose, onDelete }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-md w-full max-w-sm">
        <h3 className="text-lg font-semibold mb-4">Delete Task</h3>
        <p>Are you sure you want to delete the task "{task?.title}"?</p>
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          <button onClick={() => onDelete(task.id)} className="px-3 py-1 rounded bg-red-600 text-white">Delete</button>
        </div>
      </div>
    </div>
  )
}
