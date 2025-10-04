using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Construx.API.Migrations
{
    /// <inheritdoc />
    public partial class AddMovimentosMateriais : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "MovimentosMateriais",
                columns: table => new
                {
                    IdMovimento = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Tipo = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    Quantidade = table.Column<int>(type: "int", nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Observacao = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    IdMaterial = table.Column<int>(type: "int", nullable: false),
                    MaterialIdMaterial = table.Column<int>(type: "int", nullable: false),
                    IdObra = table.Column<int>(type: "int", nullable: false),
                    ObraIdObra = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MovimentosMateriais", x => x.IdMovimento);
                    table.ForeignKey(
                        name: "FK_MovimentosMateriais_Materiais_MaterialIdMaterial",
                        column: x => x.MaterialIdMaterial,
                        principalTable: "Materiais",
                        principalColumn: "IdMaterial",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MovimentosMateriais_Obras_ObraIdObra",
                        column: x => x.ObraIdObra,
                        principalTable: "Obras",
                        principalColumn: "IdObra",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MovimentosMateriais_MaterialIdMaterial",
                table: "MovimentosMateriais",
                column: "MaterialIdMaterial");

            migrationBuilder.CreateIndex(
                name: "IX_MovimentosMateriais_ObraIdObra",
                table: "MovimentosMateriais",
                column: "ObraIdObra");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MovimentosMateriais");
        }
    }
}
