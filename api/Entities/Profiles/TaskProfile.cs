using AutoMapper;
using Entities.Dtos;

namespace Entities.Profiles
{
    public class TaskProfile : Profile
    {
        public TaskProfile() {
            CreateMap<Entities.Task, TaskGetDto>().ReverseMap();
            CreateMap<Entities.Task, TaskCreateDto>().ReverseMap();
            CreateMap<Entities.Task, TaskUpdateDto>().ReverseMap();
        }
    }
}
