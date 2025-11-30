import React, { useState, useEffect } from 'react'

export default function CreateTaskModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) setForm({ title: '', description: '', dueDate: ''})
  }, [open])

  useEffect(() => {
    const e = {}
    if (!form.title || String(form.title).trim() === '') e.title = 'Title is required'
    if (form.dueDate) {
      const d = new Date(form.dueDate)
      if (isNaN(d.getTime())) e.dueDate = 'Invalid date'
      else if (d < new Date()) e.dueDate = 'Due date must be in the future'
    }
    setErrors(e)
  }, [form])

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    if (Object.keys(errors).length) return
    const payload = {
      title: form.title,
      description: form.description,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
      assignedTo: form.assignedTo || undefined,
    }
    onCreate(payload)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded-md w-full max-w-lg">
        <h3 className="text-lg font-semibold mb-4">New Task</h3>
        <div className="grid grid-cols-1 gap-3">
          <div>
            <input className="border p-2 rounded w-full" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} placeholder="Title" />
            {errors.title && <div className="text-xs text-red-600 mt-1">{errors.title}</div>}
          </div>
          <div>
            <textarea className="border p-2 rounded w-full" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} placeholder="Description" />
          </div>
          <div>
            <input className="border p-2 rounded w-full" value={form.dueDate} onChange={e=>setForm({...form, dueDate: e.target.value})} type="datetime-local" />
            {errors.dueDate && <div className="text-xs text-red-600 mt-1">{errors.dueDate}</div>}
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          <button type="submit" disabled={Object.keys(errors).length>0} className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50">Create</button>
        </div>
      </form>
    </div>
  )
}
