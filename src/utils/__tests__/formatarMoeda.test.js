import { describe, it, expect } from "vitest";
import { formatarMoeda } from "../formatarMoeda.js";

describe("formatarMoeda", () => {
	it("deve formatar valores numéricos positivos para a moeda brasileira BRL (Caminho Feliz)", () => {
		const resultado = formatarMoeda(250);
		// Remove espaços especiais para garantir comparação precisa
		expect(resultado.replace(/\s/g, " ")).toBe("R$ 250,00");
	});

	it("deve formatar valores decimais com duas casas (Caminho Feliz)", () => {
		const resultado = formatarMoeda(180.5);
		expect(resultado.replace(/\s/g, " ")).toBe("R$ 180,50");
	});

	it("deve formatar o valor zero corretamente (Caminho Triste/Borda)", () => {
		const resultado = formatarMoeda(0);
		expect(resultado.replace(/\s/g, " ")).toBe("R$ 0,00");
	});
});
