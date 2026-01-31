using System;
using System.ComponentModel.DataAnnotations;

namespace EmployeeApp.Models
{
    public class Employee
    {
        public int Id { get; set; }

        [Required, StringLength(50)]
        public string Imie { get; set; }

        [Required, StringLength(50)]
        public string Nazwisko { get; set; }

        [Required]
        public string Stanowisko { get; set; }

        [Required]
        public string Lokalizacja { get; set; }

        [Required]
        public DateTime DataRozpoczecia { get; set; }

        [Range(0, 100000)]
        public decimal Zarobki { get; set; }
    }
}
