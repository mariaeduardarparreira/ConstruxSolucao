using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RelatorioController : ControllerBase
    {
        private readonly IRelatorioService _service;

        public RelatorioController(IRelatorioService service)
        {
            _service = service;
        }

        [HttpGet("model")]
        public async Task<IActionResult> GetModel(
            [FromQuery] string entidade,
            [FromQuery] DateTime? dtInicio,
            [FromQuery] DateTime? dtFim,
            [FromQuery] string? obra
        )
        {
            if (string.IsNullOrWhiteSpace(entidade))
                return BadRequest("A entidade é obrigatória.");

            var dados = await _service.BuscarModeloGenerico(entidade);

            return Ok(dados);
        }

        [HttpGet("model/pdf")]
        public async Task<IActionResult> ExportModelPDF(
            [FromQuery] string entidade,
            [FromQuery] DateTime? dtInicio,
            [FromQuery] DateTime? dtFim,
            [FromQuery] string? obra
        )
        {
            if (string.IsNullOrWhiteSpace(entidade))
                return BadRequest("A entidade é obrigatória.");

            var dados = await _service.BuscarModeloGenerico(entidade);
            var file = await _service.GerarPDFGenerico(dados, entidade);

            return File(file, "application/pdf", $"{entidade}.pdf");
        }

        [HttpGet("model/csv")]
        public async Task<IActionResult> ExportModelCSV(
            [FromQuery] string entidade,
            [FromQuery] DateTime? dtInicio,
            [FromQuery] DateTime? dtFim,
            [FromQuery] string? obra
        )
        {
            if (string.IsNullOrWhiteSpace(entidade))
                return BadRequest("A entidade é obrigatória.");

            var dados = await _service.BuscarModeloGenerico(entidade);
            var file = await _service.GerarCSVGenerico(dados);

            return File(file, "text/csv", $"{entidade}.csv");
        }
    }
}
