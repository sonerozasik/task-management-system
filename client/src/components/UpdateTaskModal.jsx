import React, { useState, useEffect } from 'react'

export default function UpdateTaskModal({ task, open, onClose, onUpdate }) {
  const [form, setForm] = useState({ title: '', description: '', status: '', dueDate: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 0,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : '',
      })
    }
  }, [task])

  useEffect(()=>{
    const e = {}
    if (!form.title || String(form.title).trim() === '') e.title = 'Title is required'
    if (form.dueDate) {
      const d = new Date(form.dueDate)
      if (isNaN(d.getTime())) e.dueDate = 'Invalid date'
      else if (d < new Date()) e.dueDate = 'Due date must be in the future'
    }
    if (form.status === '' || form.status === null || form.status === undefined) e.status = 'Status is required'
    setErrors(e)
  }, [form])

  if (!open) return null

  const submit = (e) => {
    e.preventDefault()
    if (Object.keys(errors).length) return
    const payload = {
      id: task.id,
      title: form.title,
      description: form.description,
      status: Number(form.status),
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
    }
    onUpdate(payload)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded-md w-full max-w-lg">
        <h3 className="text-lg font-semibold mb-4">Update Task</h3>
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
          <div>
            <select className="border p-2 rounded w-full" value={form.status} onChange={e=>setForm({...form, status: e.target.value})}>
              <option value="">Select status</option>
              <option value={0}>To Do</option>
              <option value={1}>In Progress</option>
              <option value={2}>Done</option>
            </select>
            {errors.status && <div className="text-xs text-red-600 mt-1">{errors.status}</div>}
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
          <button type="submit" disabled={Object.keys(errors).length>0} className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50">Save</button>
        </div>
      </form>
    </div>
  )
}
