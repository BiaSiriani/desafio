import { Component } from '@angular/core';
import * as XLSX from 'xlsx';
import { ChartData } from 'chart.js';

interface Grafico {
  nome: string;
  dados: ChartData<'bar'>;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  graficos: Grafico[] = [];

  onFileChange(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });

      this.graficos = workbook.SheetNames.map((sheetName) => {
        const sheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        return this.criarGrafico(sheetName, json);
      });
    };

    reader.readAsArrayBuffer(file);
  }

  criarGrafico(nome: string, json: any[][]): Grafico {
    if (json.length < 2) return { nome, dados: { labels: [], datasets: [] } };

    const labels = json[0].slice(1); // Primeira linha: títulos das colunas
    const valores = json.slice(1).map((linha) => linha.slice(1));

    // Cria um dataset por linha (por exemplo, um produto)
    const datasets = json.slice(1).map((linha) => ({
      label: linha[0],
      data: linha.slice(1).map(Number),
    }));

    return {
      nome,
      dados: {
        labels,
        datasets,
      },
    };
  }
}