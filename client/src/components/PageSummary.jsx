import React from 'react'

function StatCard({ label, value, className }) {
  return (
    <div className={`p-4 bg-white rounded-lg shadow-sm ${className}`}>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-gray-900">{value}</div>
    </div>
  )
}

export default function PageSummary({ tasks = [] }) {
  const total = tasks.length
  const done = tasks.filter(t => (t.status == 0)).length
  const inProgress = tasks.filter(t => (t.status == 1)).length
  const todo = tasks.filter(t => (t.status == 2)).length

  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value={total} />
        <StatCard label="To Do" value={todo} className="" />
        <StatCard label="In Progress" value={inProgress} className="" />
        <StatCard label="Done" value={done} className="" />
      </div>
    </div>
  )
}
