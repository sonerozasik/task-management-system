import React, { useEffect, useState } from "react";
import TableComponent from "../components/TableComponent";
import PageSummary from "../components/PageSummary";
import { taskService } from "../services";
import UpdateTaskModal from "../components/UpdateTaskModal";
import DeleteTaskModal from "../components/DeleteTaskModal";
import CreateTaskModal from "../components/CreateTaskModal";

const columns = [
    { header: "Title", accessor: "title" },
    { header: "Description", accessor: "description" },
    { header: "Status", accessor: "status" },
    { header: "Due Date", accessor: "dueDate" },
    { header: "Created Time", accessor: "createTime" },
    { header: "Update Time", accessor: "updateTime" },
];

const TasksPage = () => {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [selectedTask, setSelectedTask] = useState(null)
    const [editing, setEditing] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [creating, setCreating] = useState(false)
    const [filterStatus, setFilterStatus] = useState('')
    const [filterDueDate, setFilterDueDate] = useState('')

    const fetchTasks = () => {
        setLoading(true)
        taskService.getAllTasks()
            .then(res =>{
                setTasks(res)
            }) 
            .catch(err => setError(err.message || 'Hata oluştu'))
            .finally(() => setLoading(false))
    }

    const applyFilters = () => {
        setLoading(true)
        const filters = {}
        if (filterStatus !== '') filters.status = Number(filterStatus)
        if (filterDueDate) filters.dueDate = filterDueDate
        taskService.filterTasks(filters)
            .then(res => setTasks(res))
            .catch(err => setError(err.message || 'Filtreleme hatası'))
            .finally(()=>setLoading(false))
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    const handleEdit = (task) => {
        setSelectedTask(task)
        setEditing(true)
    }

    const handleDelete = (task) => {
        setSelectedTask(task)
        setDeleting(true)
    }

    const handleUpdate = (payload) => {
        taskService.updateTask(payload.id, payload)
            .then(()=>{
                setEditing(false)
                setSelectedTask(null)
                fetchTasks()
            })
            .catch(err=>{
                console.error(err)
                alert('Güncelleme başarısız')
            })
    }

    const handleConfirmDelete = (id) => {
        taskService.deleteTask(id)
            .then(()=>{
                setDeleting(false)
                setSelectedTask(null)
                fetchTasks()
            })
            .catch(err=>{
                console.error(err)
                alert('Silme başarısız')
            })
    }

    const handleCreate = (payload) => {
        taskService.createTask(payload)
            .then(()=>{
                setCreating(false)
                fetchTasks()
            })
            .catch(err=>{
                console.error(err)
                alert('Oluşturma başarısız')
            })
    }

    return (
        <div>
            {loading ? (
                <div className="p-6 text-center">Loading...</div>
            ) : error ? (
                <div className="p-6 text-center text-red-600">{error}</div>
            ) : (
                <>
                                        <PageSummary tasks={tasks} />
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} className="px-2 py-1 border rounded">
                                <option value="">All Statuses</option>
                                <option value="0">To Do</option>
                                <option value="1">In Progress</option>
                                <option value="2">Done</option>
                            </select>
                            <input type="date" value={filterDueDate} onChange={e=>setFilterDueDate(e.target.value)} className="px-2 py-1 border rounded" />
                            <button onClick={applyFilters} className="px-3 py-1 bg-blue-600 text-white rounded">Apply</button>
                            <button onClick={() => { setFilterStatus(''); setFilterDueDate(''); fetchTasks() }} className="px-3 py-1 bg-gray-200 text-gray-800 rounded">Clear</button>
                        </div>
                        <div>
                            <button onClick={()=>setCreating(true)} className="inline-flex items-center px-3 py-1 bg-green-600 text-white rounded">
                                New Task
                            </button>
                        </div>
                    </div>
                    <TableComponent data={tasks} onEdit={handleEdit} onDelete={handleDelete} />
                    <CreateTaskModal open={creating} onClose={()=>setCreating(false)} onCreate={handleCreate} />
                    <UpdateTaskModal task={selectedTask} open={editing} onClose={()=>setEditing(false)} onUpdate={handleUpdate} />
                    <DeleteTaskModal task={selectedTask} open={deleting} onClose={()=>setDeleting(false)} onDelete={handleConfirmDelete} />
                </>
            )}
        </div>
    );
};

export default TasksPage;
