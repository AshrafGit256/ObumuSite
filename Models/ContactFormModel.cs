using System.ComponentModel.DataAnnotations;

namespace ObumuWebsite.Models;

public class ContactFormModel
{
    [Required] public string FirstName { get; set; } = "";
    [Required] public string LastName { get; set; } = "";
    [Required, EmailAddress] public string Email { get; set; } = "";
    public string? Phone { get; set; }
    [Required] public string Topic { get; set; } = "";
    [Required] public string Message { get; set; } = "";
}
