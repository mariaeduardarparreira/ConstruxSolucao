using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers.View
{
    public class ObrasController : Controller
    {
        public IActionResult Index()
        {
            return View("Index");
        }
        public IActionResult Create() => View("Create");
        public IActionResult Edit(int id)
        {
            ViewData["ObraId"] = id;
            return View("Edit");
        }
        public IActionResult Delete(int id)
        {
            ViewData["ObraId"] = id;
            return View("Delete");
        }
    }
}
