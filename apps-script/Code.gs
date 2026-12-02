// Google Apps Script — receptor de leads da Formação Agêntica.
// Planilha: https://docs.google.com/spreadsheets/d/1K4L7UrsLRTa8eVy5UavaaRq3kTT4lv2UZlt4zxAqshM
// Implantar como "App da Web": executar como EU, acesso: QUALQUER PESSOA.
const SHEET_ID = '1K4L7UrsLRTa8eVy5UavaaRq3kTT4lv2UZlt4zxAqshM';
const TAB = 'Página1';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
    const obs = [
      d.referrer ? 'ref: ' + d.referrer : '',
      d.utm_content ? 'content: ' + d.utm_content : '',
      d.utm_term ? 'term: ' + d.utm_term : ''
    ].filter(String).join(' | ');
    sh.appendRow([
      new Date(), d.name, d.email, d.whatsapp,
      (d.source || '') + ' (' + (d.page || '') + ')',
      d.utm_source || '', d.utm_medium || '', d.utm_campaign || '',
      'Claude na Prática 2.0', 'Novo', obs
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
}
