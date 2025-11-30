using AutoMapper;
using Entities.Dtos;
using Entities.Exceptions;
using Moq;
using Repositories.Repositories.Interfaces;
using Services.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Xunit;

namespace Tests
{
    public class TaskServiceTests
    {
        private readonly Mock<ITaskRepository> _mockRepo;
        private readonly IMapper _mapper;
        private readonly TaskService _service;

        public TaskServiceTests()
        {
            _mockRepo = new Mock<ITaskRepository>();

            var config = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<Entities.Entities.Task, Entities.Dtos.TaskGetDto>();
                cfg.CreateMap<Entities.Dtos.TaskCreateDto, Entities.Entities.Task>();
                cfg.CreateMap<Entities.Dtos.TaskUpdateDto, Entities.Entities.Task>();
            });

            config.AssertConfigurationIsValid();

            _mapper = config.CreateMapper();

            _service = new TaskService(_mockRepo.Object, _mapper);
        }

        [Fact]
        public async Task GetAll_ReturnsMappedDtos()
        {
            // Arrange
            var now = DateTime.UtcNow;
            var entities = new List<Entities.Entities.Task>
            {
                new Entities.Entities.Task { Id = 1, Title = "T1", Description = "D1", Status = Entities.Enums.TaskStatus.ToDo, DueDate = now.AddDays(1), CreateTime = now },
                new Entities.Entities.Task { Id = 2, Title = "T2", Description = "D2", Status = Entities.Enums.TaskStatus.InProgress, DueDate = now.AddDays(2), CreateTime = now }
            };

            _mockRepo.Setup(r => r.GetAllAsync()).ReturnsAsync(entities);

            // Act
            var result = (await _service.GetAllAsync()).ToList();

            // Assert
            Assert.Equal(2, result.Count);
            Assert.Equal("T1", result[0].Title);
            Assert.Equal("T2", result[1].Title);
            Assert.Equal(1, result[0].Id);
        }

        [Fact]
        public async Task GetById_ReturnsDto_WhenFound()
        {
            // Arrange
            var now = DateTime.UtcNow;
            var entity = new Entities.Entities.Task { Id = 5, Title = "Single", Description = "Desc", Status = Entities.Enums.TaskStatus.Done, DueDate = now, CreateTime = now };
            _mockRepo.Setup(r => r.GetByIdAsync(5)).ReturnsAsync(entity);

            // Act
            var dto = await _service.GetByIdAsync(5);

            // Assert
            Assert.NotNull(dto);
            Assert.Equal(5, dto!.Id);
            Assert.Equal("Single", dto.Title);
        }

        [Fact]
        public async Task AddAsync_CallsAddAndSave()
        {
            // Arrange
            var createDto = new TaskCreateDto { Title = "New", Description = "New desc", DueDate = DateTime.UtcNow.AddDays(3) };
            _mockRepo.Setup(r => r.AddAsync(It.IsAny<Entities.Entities.Task>())).Returns(Task.CompletedTask);
            _mockRepo.Setup(r => r.SaveChangesAsync()).ReturnsAsync(1);

            // Act
            await _service.AddAsync(createDto);

            // Assert
            _mockRepo.Verify(r => r.AddAsync(It.Is<Entities.Entities.Task>(t => t.Title == "New" && t.Description == "New desc")), Times.Once);
            _mockRepo.Verify(r => r.SaveChangesAsync(), Times.Once);
        }

        [Fact]
        public async Task UpdateAsync_Updates_WhenExists()
        {
            // Arrange
            var existing = new Entities.Entities.Task { Id = 10, Title = "Old", Description = "Old", Status = Entities.Enums.TaskStatus.ToDo, DueDate = DateTime.UtcNow, CreateTime = DateTime.UtcNow };
            var updateDto = new TaskUpdateDto { Id = 10, Title = "Updated", Description = "Updated desc", Status = Entities.Enums.TaskStatus.InProgress, DueDate = DateTime.UtcNow.AddDays(1) };

            _mockRepo.Setup(r => r.GetByIdAsync(10)).ReturnsAsync(existing);
            _mockRepo.Setup(r => r.Update(It.IsAny<Entities.Entities.Task>()));
            _mockRepo.Setup(r => r.SaveChangesAsync()).ReturnsAsync(1);

            // Act
            await _service.UpdateAsync(updateDto);

            // Assert
            _mockRepo.Verify(r => r.GetByIdAsync(10), Times.Once);
            _mockRepo.Verify(r => r.Update(It.Is<Entities.Entities.Task>(t => t.Title == "Updated" && t.Status == Entities.Enums.TaskStatus.InProgress)), Times.Once);
            _mockRepo.Verify(r => r.SaveChangesAsync(), Times.Once);
        }

        [Fact]
        public async Task UpdateAsync_ThrowsNotFound_WhenMissing()
        {
            // Arrange
            var updateDto = new TaskUpdateDto { Id = 99, Title = "X", Description = "X", Status = Entities.Enums.TaskStatus.ToDo, DueDate = DateTime.UtcNow };
            _mockRepo.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Entities.Entities.Task?)null);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() => _service.UpdateAsync(updateDto));
            _mockRepo.Verify(r => r.Update(It.IsAny<Entities.Entities.Task>()), Times.Never);
        }

        [Fact]
        public async Task DeleteAsync_Removes_WhenExists()
        {
            // Arrange
            var existing = new Entities.Entities.Task { Id = 7, Title = "ToDelete", CreateTime = DateTime.UtcNow };
            _mockRepo.Setup(r => r.GetByIdAsync(7)).ReturnsAsync(existing);
            _mockRepo.Setup(r => r.Remove(It.IsAny<Entities.Entities.Task>()));
            _mockRepo.Setup(r => r.SaveChangesAsync()).ReturnsAsync(1);

            // Act
            await _service.DeleteAsync(7);

            // Assert
            _mockRepo.Verify(r => r.GetByIdAsync(7), Times.Once);
            _mockRepo.Verify(r => r.Remove(It.Is<Entities.Entities.Task>(t => t.Id == 7)), Times.Once);
            _mockRepo.Verify(r => r.SaveChangesAsync(), Times.Once);
        }

        [Fact]
        public async Task DeleteAsync_ThrowsNotFound_WhenMissing()
        {
            // Arrange
            _mockRepo.Setup(r => r.GetByIdAsync(123)).ReturnsAsync((Entities.Entities.Task?)null);

            // Act & Assert
            await Assert.ThrowsAsync<NotFoundException>(() => _service.DeleteAsync(123));
        }
    }
}
