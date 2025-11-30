using Entities.Dtos;
using Microsoft.AspNetCore.Mvc;
using Services.Services.Interfaces;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var tasks = await _taskService.GetAllAsync();
        return Ok(tasks);
    }

    // New: filtered endpoint with optional query parameters
    // Example: GET /api/tasks/filter?status=InProgress&dueDate=2025-12-31
    [HttpGet("filter")]
    public async Task<IActionResult> GetFiltered([FromQuery] Entities.Enums.TaskStatus? status, [FromQuery] DateTime? dueDate)
    {
        var tasks = await _taskService.GetFilteredAsync(status, dueDate);
        return Ok(tasks);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TaskCreateDto task)
    {
        await _taskService.AddAsync(task);
        return Ok(task);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        TaskGetDto taskGetDto = await _taskService.GetByIdAsync(id);
        return Ok(taskGetDto);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await _taskService.DeleteAsync(id);
        return Ok(id);
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] TaskUpdateDto taskUpdateDto)
    {
        await _taskService.UpdateAsync(taskUpdateDto);
        return Ok(taskUpdateDto);
    }
}