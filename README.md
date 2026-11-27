# Selenium SauceDemo Automation

Portofolio UI Automation Testing pada [SauceDemo](https://www.saucedemo.com/) menggunakan Selenium WebDriver dan JavaScript. Skenario mengacu pada enam Test Run dari [Manual QA SauceDemo](https://github.com/obyy47/manual-qa-portfolio), dengan Test Case Design sebagai dasar assertions.

Project mencakup 41 automated tests unik, Page Object Model (POM), Data-Driven Testing, eksekusi Chrome dan Firefox, serta Mochawesome Reporting dengan Screenshot on Failure.

## Tech Stack

| Tool | Fungsi |
| --- | --- |
| JavaScript (CommonJS), Node.js | Bahasa dan runtime |
| Selenium WebDriver 4.54.0, Selenium Manager | Browser automation dan driver management |
| Mocha 12.0.3, Node.js Assert | Test runner dan assertions |
| Mochawesome 8.1.1 | Report HTML/JSON |

## Testing Scope

| Manual Test Run | Suite | Automated Tests |
| --- | --- | ---: |
| 12 · Smoke Testing | `smoke` | 4 |
| 06 · End-to-End | `end-to-end` | 1 |
| 02 · Product List & Sorting | `product-list` | 20 |
| 04 · Positive Checkout | `checkout-positive` | 5 |
| 10 · Negative Checkout | `checkout-negative` | 10 |
| 13 · Access Control & Session | `access-control` | 4 |
| **Full Regression (unik)** | `full` | **41** |

Enam Test Run historis memuat 27 Manual Test Case ID unik: 21 Full Coverage dan 6 Partial Coverage pada tingkat ID. Product List menguji empat opsi sorting pada lima akun demo. SWA-17, SWA-27, dan SWA-43 digunakan lintas suite tanpa duplikasi implementasi; SWA-35 dan SWA-48 berbagi satu automated test.

Detail skenario, akun, coverage, dan asumsi: [Test Coverage Mapping](docs/test-coverage.md).

## Project Structure & Design

| Path | Isi |
| --- | --- |
| `pages/` | Page objects, locators, dan aksi UI |
| `tests/` | Test cases, checkout flow, assertions, dan Mocha hooks |
| `data/` | Akun demo, produk, dan test data |
| `utils/` | Browser configuration, driver, dan suite mapping |
| `scripts/` | Runner untuk memilih browser, mode, dan suite |
| `docs/` | Test coverage mapping |
| `reports/` · `screenshots/` | Report HTML/JSON dan evidence kegagalan |

Setiap test membuka sesi browser baru. Explicit waits dan pencarian ulang elemen membantu menangani stale reference. Test suites menggunakan mapping ID di `utils/suites.js` agar test yang sama dapat digunakan kembali tanpa menduplikasi source code.

## Setup & Execution

Buka folder yang berisi `package.json` di VS Code. Gunakan Command Prompt pada Windows. Siapkan Chrome, Firefox, dan koneksi internet. Versi Node.js sesuai `engines`: 22.23.4+ pada major 22, 24.22.1+ pada major 24, atau 26.12.1+.

```bat
npm ci
npm audit
```

Jalankan suite satu per satu. Berikut konfigurasi yang digunakan untuk hasil execution pada bagian berikut:

```bat
npm run test:suite -- firefox smoke
npm run test:suite -- firefox end-to-end
npm run test:suite -- firefox product-list
npm run test:suite -- chrome checkout-positive --headless
npm run test:suite -- chrome checkout-negative --headless
npm run test:suite -- chrome access-control --headless
```

Runner juga menyediakan Full Regression melalui `npm run test:chrome`, `npm run test:firefox`, `npm run test:chrome:headless`, dan `npm run test:firefox:headless`. Tambahkan `--dry-run` pada command suite untuk melihat test yang dipilih tanpa membuka browser.

## Test Execution Results

Execution lokal di Windows pada **26 November 2026**, menggunakan Firefox 161.0 (headed) dan Chrome 158.0.8127.38 (headless).

| Test Suite | Browser / Mode | Total | Passed | Failed | Report HTML |
| --- | --- | ---: | ---: | ---: | --- |
| Smoke Testing | Firefox / Headed | 4 | 4 | 0 | [Report](reports/firefox-headed/smoke/2026-11-26T10-54-47-113Z-16712/selenium-report.html) |
| End-to-End | Firefox / Headed | 1 | 1 | 0 | [Report](reports/firefox-headed/end-to-end/2026-11-26T10-55-29-787Z-20356/selenium-report.html) |
| Product List & Sorting | Firefox / Headed | 20 | 12 | 8 | [Report](reports/firefox-headed/product-list/2026-11-26T10-56-32-955Z-8460/selenium-report.html) |
| Positive Checkout | Chrome / Headless | 5 | 3 | 2 | [Report](reports/chrome-headless/checkout-positive/2026-11-26T11-02-02-094Z-17868/selenium-report.html) |
| Negative Checkout | Chrome / Headless | 10 | 5 | 5 | [Report](reports/chrome-headless/checkout-negative/2026-11-26T11-03-11-259Z-2760/selenium-report.html) |
| Access Control & Session | Chrome / Headless | 4 | 4 | 0 | [Report](reports/chrome-headless/access-control/2026-11-26T11-04-06-749Z-19184/selenium-report.html) |
| **Total** | | **44** | **29** | **15** | |

Pass rate berdasarkan test yang benar-benar dijalankan: **65,91%**. Total 44 executions mencakup 41 automated tests unik karena tiga test digunakan lintas suite. Seluruh 15 kegagalan tercatat sebagai assertion failure, tanpa Automation Execution Failure yang tercatat pada enam report ini.

### Failure Summary

| Test Case | Observasi | Failed |
| --- | --- | ---: |
| SWA-8 | Sorting `problem_user` tidak berubah sesuai opsi | 3 |
| SWA-10 | Sorting `error_user` menampilkan dialog error | 3 |
| SWA-11 | Urutan harga `visual_user` tidak sesuai | 2 |
| SWA-18 | Data checkout `problem_user` tidak sesuai dan Continue gagal | 1 |
| SWA-20 | Finish pada `error_user` tidak membuka halaman konfirmasi | 1 |
| SWA-44, 45, 47 | Input whitespace diterima | 3 |
| SWA-46 | Assertion judul halaman gagal sebelum validasi Postal Code | 1 |
| SWA-42 / 37 | Checkout dengan Cart kosong dapat dilanjutkan ke halaman informasi | 1 |
| **Total** | | **15** |

## Reporting & Evidence

Mochawesome menghasilkan report HTML dan JSON dengan Expected Result, Actual Result, status, browser, serta durasi. Screenshot on Failure dibuat melalui Mocha hooks dan Selenium WebDriver.

- Report: `reports/<browser>-<mode>/<suite>/<run-id>/`
- Screenshot: `screenshots/<browser>-<mode>/<suite>/<run-id>/`

Enam report di atas memiliki 15 referensi screenshot kegagalan yang tersedia. Run ID membedakan setiap execution sehingga hasil lama tidak tertimpa. Untuk melihat report secara lokal, buka file HTML dengan browser dan pertahankan struktur folder agar tautan screenshot berfungsi.

## Notes & Limitations

- Hasil terbaru menggunakan pembagian suite pada dua browser dan dua mode; bukan validasi setiap suite pada seluruh kombinasi browser dan mode.
- Failed menunjukkan ketidaksesuaian terhadap assertion, bukan otomatis bug yang terkonfirmasi. SWA-46 berhenti pada assertion judul halaman; kemungkinan synchronization perlu dibedakan dari defect Postal Code. Timeout pernah muncul pada execution sebelumnya, sehingga stabilitas penuh belum terbukti.
- Whitespace dan Cart kosong diuji berdasarkan asumsi business rules pada test design. Keduanya memerlukan konfirmasi requirement sebelum diklasifikasikan sebagai defect.
- Unduhan dan isi PDF serta pemeriksaan visual berbasis baseline belum diotomasi. Access Control terbatas pada akses halaman dan sesi melalui UI. `performance_glitch_user` digunakan untuk functional testing, bukan performance testing.
- Hasil `npm audit` lokal terbaru belum disertakan dalam evidence ini. Jalankan audit sesuai kebutuhan saat instalasi dependencies.
