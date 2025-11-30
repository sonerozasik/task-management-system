using Entities.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Services.Services.Interfaces
{
    public interface ITaskService
    {
        Task<TaskGetDto?> GetByIdAsync(int id);
        Task<IEnumerable<TaskGetDto>> GetAllAsync();
        Task AddAsync(TaskCreateDto taskCreateDto);
        Task UpdateAsync(TaskUpdateDto task);
        Task DeleteAsync(int id);
        Task<IEnumerable<TaskGetDto>> GetFilteredAsync(Entities.Enums.TaskStatus? status, DateTime? dueDate);
    }
}
