using AutoMapper;
using Entities.Dtos;
using Entities.Exceptions;
using Repositories.Repositories.Interfaces;
using Services.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace Services.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;
        private readonly IMapper _mapper;

        public TaskService(ITaskRepository taskRepository, IMapper mapper)
        {
            _taskRepository = taskRepository;
            _mapper = mapper;
        }

        public async Task<TaskGetDto?> GetByIdAsync(int id)
        {
            var entity = await _taskRepository.GetByIdAsync(id);
            return entity == null ? null : _mapper.Map<TaskGetDto>(entity);
        }

        public async Task<IEnumerable<TaskGetDto>> GetAllAsync()
        {
            var entities = await _taskRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<TaskGetDto>>(entities);
        }

        public async Task AddAsync(TaskCreateDto taskCreateDto)
        {
            var task = new Entities.Entities.Task
            {
                Title = taskCreateDto.Title,
                Description = taskCreateDto.Description,
                DueDate = taskCreateDto.DueDate,
                CreateTime = DateTime.UtcNow
            };
            await _taskRepository.AddAsync(task);
            await _taskRepository.SaveChangesAsync();
        }

        public async Task UpdateAsync(TaskUpdateDto taskUpdateDto)
        {
            var task = await _taskRepository.GetByIdAsync(taskUpdateDto.Id);
            if (task != null)
            {
                _mapper.Map(taskUpdateDto, task);
                task.UpdateTime = DateTime.UtcNow;
                _taskRepository.Update(task);
                await _taskRepository.SaveChangesAsync();
            }
            else
            {
                throw new NotFoundException("Task not found");
            }
        }

        public async Task DeleteAsync(int id)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task != null)
            {
                _taskRepository.Remove(task);
                await _taskRepository.SaveChangesAsync();
            }
            else
            {
                throw new NotFoundException("Task not found");
            }
        }

        public async Task<IEnumerable<TaskGetDto>> GetFilteredAsync(Entities.Enums.TaskStatus? status, DateTime? dueDate)
        {
            var query = _taskRepository.Query();

            query = query.Where(t => t.DeleteTime == null);

            if (status.HasValue)
            {
                query = query.Where(t => t.Status == status.Value);
            }

            if (dueDate.HasValue)
            {
                var targetDate = dueDate.Value.Date;
                query = query.Where(t => t.DueDate.Date == targetDate);
            }

            var entities = await query.ToListAsync();
            return _mapper.Map<IEnumerable<TaskGetDto>>(entities);
        }
    }

}
