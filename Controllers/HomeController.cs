using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using ObumuWebsite.Models;

namespace ObumuWebsite.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    public IActionResult Index() => View();
    public IActionResult Donate() => View();
    public IActionResult HowItWorks() => View();
    public IActionResult StartCollection() => View();
    public IActionResult Fees() => View();
    public IActionResult About() => View();
    public IActionResult Contact() => View();

    [HttpPost]
    public IActionResult Contact(ContactFormModel model)
    {
        if (ModelState.IsValid)
        {
            TempData["Success"] = "Message sent! We'll get back to you within 24 hours.";
            return RedirectToAction("Contact");
        }
        return View(model);
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
