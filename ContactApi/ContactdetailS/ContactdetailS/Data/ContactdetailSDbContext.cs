using ContactdetailS.Models.Domain;
using Microsoft.EntityFrameworkCore;

namespace ContactdetailS.Data
{
    public class ContactdetailSDbContext : DbContext
    {
        public ContactdetailSDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<Contact> Contacts { get; set; }//property

        //protected ContactdetailSDbContext()
        //{
        //}
    }
}
