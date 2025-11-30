using Microsoft.EntityFrameworkCore;
using Repositories.Contexts;
using Repositories.Repositories.Base;
using Repositories.Repositories.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Repositories.Repositories
{
    public class TaskRepository : Repository<Entities.Entities.Task>, ITaskRepository
    {
        public TaskRepository(AppDbContext context) : base(context)
        {
        }

    }
}
