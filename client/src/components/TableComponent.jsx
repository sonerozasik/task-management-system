import React from 'react';
import { useTaskContext } from '../context/TaskContext'
import { FiEdit, FiTrash2 } from 'react-icons/fi'

const statusBadge = (status) => {
    const base = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium';
    if (status === 0) return `${base} bg-blue-100 text-blue-800`;
    if (status === 1) return `${base} bg-yellow-100 text-yellow-800`;
    if (status === 2) return `${base} bg-green-100 text-green-800`;
    return `${base} bg-gray-100 text-gray-800`;
};

const TableComponent = ({ data = [], onEdit, onDelete }) => {
    if (!Array.isArray(data)) data = [];
    const { getStatusText } = useTaskContext()

    const formatValue = (v, accessor) => {
        if (v === null || v === undefined) return ''
        if (v instanceof Date) return v.toLocaleString()
        if (Array.isArray(v)) return v.join(', ')
        if (accessor === 'status') return getStatusText(v)
        return String(v)
    }

    return (
        <div>
            

            <div className="block bg-white rounded-md shadow-sm">
                {data.length === 0 ? (
                    <div className="p-6 text-center text-gray-600">No Data</div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200 table-auto">
                        <thead>
                            <tr className="bg-gray-50">
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Title</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Due Date</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">Created Time</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">Update Time</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100">
                            {data.map((row, idx) => (
                                <tr key={row.id ?? idx} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 align-top"><div className="text-sm text-gray-800">{formatValue(row.title, 'title')}</div></td>
                                        <td className="px-4 py-3 align-top"><div className="text-sm text-gray-800">{formatValue(row.description, 'description')}</div></td>
                                        <td className="px-4 py-3 align-top">{(() => { const statusText = getStatusText(row.status); return <span className={statusBadge(row.status)}>{statusText}</span> })()}</td>
                                        <td className="px-4 py-3 align-top"><div className="text-sm text-gray-800">{formatValue(row.dueDate, 'dueDate')}</div></td>
                                        <td className="px-4 py-3 align-top hidden md:table-cell"><div className="text-sm text-gray-800">{formatValue(row.createTime, 'createTime')}</div></td>
                                        <td className="px-4 py-3 align-top hidden md:table-cell"><div className="text-sm text-gray-800">{formatValue(row.updateTime, 'updateTime')}</div></td>
                                    <td className="px-4 py-3 align-top text-right">
                                        <div className="inline-flex items-center justify-end space-x-2 whitespace-nowrap">
                                            <button onClick={()=>typeof onEdit === 'function' && onEdit(row)} className="text-sm px-2 py-1 bg-indigo-600 text-white rounded">Edit</button>
                                            <button onClick={()=>typeof onDelete === 'function' && onDelete(row)} className="text-sm px-2 py-1 bg-red-600 text-white rounded">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default TableComponent;