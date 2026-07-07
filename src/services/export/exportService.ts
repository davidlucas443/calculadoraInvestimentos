import * as FileSystem from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as XLSX from 'xlsx';

import { DashboardSnapshot } from '@/types/domain';
import { formatCurrency, formatPercent } from '@/utils/format';

async function shareFile(uri: string, mimeType: string, filename: string): Promise<string> {
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType,
      dialogTitle: filename,
      UTI: mimeType,
    });
  }

  return uri;
}

export async function exportSnapshotToJson(snapshot: DashboardSnapshot): Promise<string> {
  const uri = `${FileSystem.documentDirectory}patrimonio-${Date.now()}.json`;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(snapshot, null, 2));
  return shareFile(uri, 'application/json', 'Exportação JSON');
}

export async function exportSnapshotToCsv(snapshot: DashboardSnapshot): Promise<string> {
  const rows = [
    ['Indicador', 'Valor'],
    ['Patrimônio total', snapshot.totalPatrimony],
    ['Valor investido', snapshot.investedValue],
    ['Valor atual', snapshot.currentValue],
    ['Lucro', snapshot.profitValue],
    ['Lucro %', snapshot.profitPercent],
    ['Dividendos recebidos', snapshot.dividendsReceived],
    ['Dividendos previstos', snapshot.dividendsProjected],
    ['Aportes do mês', snapshot.monthlyContributions],
  ];

  const csv = rows.map((row) => row.join(';')).join('\n');
  const uri = `${FileSystem.documentDirectory}patrimonio-${Date.now()}.csv`;
  await FileSystem.writeAsStringAsync(uri, csv);
  return shareFile(uri, 'text/csv', 'Exportação CSV');
}

export async function exportSnapshotToExcel(snapshot: DashboardSnapshot): Promise<string> {
  const workbook = XLSX.utils.book_new();
  const rows = [
    { Indicador: 'Patrimônio total', Valor: snapshot.totalPatrimony },
    { Indicador: 'Valor investido', Valor: snapshot.investedValue },
    { Indicador: 'Valor atual', Valor: snapshot.currentValue },
    { Indicador: 'Lucro', Valor: snapshot.profitValue },
    { Indicador: 'Lucro %', Valor: snapshot.profitPercent },
    { Indicador: 'Dividendos recebidos', Valor: snapshot.dividendsReceived },
    { Indicador: 'Dividendos previstos', Valor: snapshot.dividendsProjected },
    { Indicador: 'Aportes do mês', Valor: snapshot.monthlyContributions },
  ];

  const sheet = XLSX.utils.json_to_sheet(rows.map((row) => ({ Indicador: row.Indicador, Valor: row.Valor })));
  XLSX.utils.book_append_sheet(workbook, sheet, 'Resumo');

  const base64 = XLSX.write(workbook, { type: 'base64', bookType: 'xlsx' });
  const uri = `${FileSystem.documentDirectory}patrimonio-${Date.now()}.xlsx`;
  await FileSystem.writeAsStringAsync(uri, base64, { encoding: FileSystem.EncodingType.Base64 });
  return shareFile(uri, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Exportação Excel');
}

export async function exportSnapshotToPdf(snapshot: DashboardSnapshot): Promise<string> {
  const html = `
    <html>
      <body style="font-family: Arial, sans-serif; padding: 24px; color: #0f172a;">
        <h1 style="margin-bottom: 8px;">PatrimoniOS</h1>
        <p style="margin-top: 0; color: #475569;">Resumo patrimonial offline</p>
        <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
          <tr><td>Patrimônio total</td><td>${formatCurrency(snapshot.totalPatrimony)}</td></tr>
          <tr><td>Valor investido</td><td>${formatCurrency(snapshot.investedValue)}</td></tr>
          <tr><td>Valor atual</td><td>${formatCurrency(snapshot.currentValue)}</td></tr>
          <tr><td>Lucro</td><td>${formatCurrency(snapshot.profitValue)}</td></tr>
          <tr><td>Lucro %</td><td>${formatPercent(snapshot.profitPercent)}</td></tr>
        </table>
      </body>
    </html>
  `;

  const result = await Print.printToFileAsync({ html });
  return shareFile(result.uri, 'application/pdf', 'Exportação PDF');
}
