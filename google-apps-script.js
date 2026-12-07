/**
 * ============================================================================
 * SKRIP GOOGLE APPS SCRIPT UNTUK MENYIMPAN DATA FORM KE GOOGLE SHEETS
 * ============================================================================
 * Cara pakai:
 * 1. Buka Google Drive -> Buat Google Sheets baru.
 * 2. Klik menu: Extensions (Ekstensi) -> Apps Script.
 * 3. Hapus semua kode bawaan, lalu copy-paste SELURUH kode di file ini.
 * 4. Klik Save (ikon disket).
 * 5. Klik Deploy -> New deployment -> pilih Type: Web app.
 *    - Execute as: Me (Email Anda)
 *    - Who has access: Anyone (Siapa saja)
 * 6. Klik Deploy -> Authorize access (izinkan akses ke Google Sheets Anda).
 * 7. Salin "Web app URL" yang muncul, lalu tempel ke file config.js pada bagian:
 *    formBackend.mode = "google_sheets"
 *    formBackend.googleScriptUrl = "PASTE_URL_ANDA_DI_SINI"
 * ============================================================================
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Buat header kolom otomatis jika baris pertama masih kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Waktu Daftar",
        "Nama Lengkap",
        "No WhatsApp",
        "Email",
        "Sumber Info",
        "Catatan / Usia",
        "Program",
        "Halaman Asal"
      ]);
      // Tebalkan baris header
      sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("id-ID"),
      data.nama || "",
      data.whatsapp ? "'" + data.whatsapp : "", // Tanda petik agar +62 tidak diubah jadi rumus oleh Sheets
      data.email || "",
      data.source || "-",
      data.catatan || "-",
      data.program || "-",
      data.halaman || "-"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", message: "Data tersimpan" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("Endpoint Google Sheets Landing Page Aktif!")
    .setMimeType(ContentService.MimeType.TEXT);
}
