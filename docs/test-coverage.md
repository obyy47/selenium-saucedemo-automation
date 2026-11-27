# Test Coverage — SauceDemo

Enam ekspor Test Run berisi **34 execution records**, **30 keanggotaan Test Case pada suite**, dan **27 Manual Test Case ID unik**. Test Case Design di workbook master melengkapi langkah, data, dan Expected Result. Catatan Qase dan Jira memberi konteks historis. Setiap automated test membaca hasilnya sendiri dari SauceDemo.

Full Regression berisi **41 automated tests unik**. Menjalankan keenam suite secara terpisah menghasilkan total **44 test executions** karena SWA-17, SWA-27, dan SWA-43 digunakan lintas suite. Execution final menggunakan pembagian suite antara Firefox Headed dan Chrome Headless. Hasil masing-masing execution tercatat di report.

| Run | File Test Run | ID per run | Execution records | Automated tests dipilih |
| --- | --- | ---: | ---: | ---: |
| 02 | saucedemo-run02-product-list.xlsx | 5 | 7 | 20 |
| 04 | saucedemo-run04-checkout-positive.xlsx | 5 | 5 | 5 |
| 06 | saucedemo-run06-end-to-end.xlsx | 1 | 1 | 1 |
| 10 | saucedemo-run10-checkout-negative.xlsx | 10 | 12 | 10 |
| 12 | saucedemo-run12-smoke.xlsx | 4 | 4 | 4 |
| 13 | saucedemo-run13-security.xlsx | 5 | 5 | 4 |

| Run | Manual ID | Automated Test Scenario | Akun | Test File | Coverage | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 02 | SWA-7 | Empat opsi sorting nama dan harga | standard_user | [inventory](../tests/inventory.test.js) | Full Coverage | |
| 02 | SWA-8 | Empat opsi sorting nama dan harga | problem_user | [inventory](../tests/inventory.test.js) | Full Coverage | Gambar produk tercatat sebagai observasi historis di luar Expected Result sorting. |
| 02 | SWA-9 | Empat opsi sorting nama dan harga | performance_glitch_user | [inventory](../tests/inventory.test.js) | Full Coverage | Memeriksa urutan produk. |
| 02 | SWA-10 | Empat opsi sorting nama dan harga | error_user | [inventory](../tests/inventory.test.js) | Full Coverage | Dialog error dianggap ketidaksesuaian. Tiga execution records historis memakai desain yang sama. |
| 02 | SWA-11 | Empat opsi sorting nama dan harga | visual_user | [inventory](../tests/inventory.test.js) | Full Coverage | Urutan dibandingkan dengan harga yang tampil. Tata letak dan gambar tercatat sebagai observasi historis di luar Expected Result sorting. |
| 04, 12 | SWA-17 | Checkout valid, konfirmasi, dan Back Home | standard_user | [checkout](../tests/checkout.test.js) | Partial Coverage | Unduhan dan isi PDF di luar cakupan automation. |
| 04 | SWA-18 | Checkout valid, konfirmasi, dan Back Home | problem_user | [checkout](../tests/checkout.test.js) | Partial Coverage | Unduhan dan isi PDF di luar cakupan automation. |
| 04 | SWA-19 | Checkout valid, konfirmasi, dan Back Home | performance_glitch_user | [checkout](../tests/checkout.test.js) | Partial Coverage | Unduhan dan isi PDF di luar cakupan automation. |
| 04 | SWA-20 | Checkout valid, konfirmasi, dan Back Home | error_user | [checkout](../tests/checkout.test.js) | Partial Coverage | Unduhan dan isi PDF di luar cakupan automation. |
| 04 | SWA-21 | Checkout valid, konfirmasi, dan Back Home | visual_user | [checkout](../tests/checkout.test.js) | Partial Coverage | Unduhan, isi PDF, dan validasi visual dari catatan Run 04 di luar cakupan automation. |
| 06, 12 | SWA-27 | Login, dua produk, Checkout, Back Home, Logout | standard_user | [e2e](../tests/e2e.test.js) | Partial Coverage | Memeriksa total $43.18. Unduhan dan isi PDF di luar cakupan automation. |
| 10 | SWA-38 | First Name kosong | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-39 | Last Name kosong | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-40 | Postal Code kosong | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-41 | Semua field kosong | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | Run 10 mencatat Failed dengan timestamp historis dan tanpa Actual Result naratif. Status tersebut belum membuktikan defect. |
| 10 | SWA-42 | Checkout saat Cart kosong | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | Duplikat SWA-37. Satu implementasi menggunakan desain SWA-37 dan opsi tombol nonaktif dari Run 10. |
| 10, 13 | SWA-43 | Buka dua halaman Checkout tanpa sesi | Tanpa login | [access-control](../tests/access-control.test.js) | Full Coverage | Tahap satu mengikuti langkah Run. Tahap dua mengikuti deskripsi master. Komentar historis tentang Cart kosong mengacu ke SWA-37/42. |
| 10 | SWA-44 | First Name hanya whitespace | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-45 | Last Name hanya whitespace | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-46 | Postal Code hanya whitespace | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 10 | SWA-47 | Semua field hanya whitespace | standard_user | [checkout](../tests/checkout.test.js) | Full Coverage | |
| 12 | SWA-1 | Login dengan kredensial valid | standard_user | [login](../tests/login.test.js) | Full Coverage | |
| 12 | SWA-22 | Buka sidebar dan pilih Logout | standard_user | [logout](../tests/logout.test.js) | Full Coverage | |
| 13 | SWA-34 | Buka Inventory tanpa sesi | Tanpa login | [access-control](../tests/access-control.test.js) | Full Coverage | |
| 13 | SWA-35 | Browser Back setelah Logout | standard_user | [access-control](../tests/access-control.test.js) | Full Coverage | Berbagi langkah dan Expected Result dengan SWA-48. |
| 13 | SWA-36 | Buka Cart tanpa sesi | Tanpa login | [access-control](../tests/access-control.test.js) | Full Coverage | |
| 13 | SWA-48 | Browser Back setelah Logout | standard_user | [access-control](../tests/access-control.test.js) | Full Coverage | Memakai automated test yang sama dengan SWA-35. |

**Cakupan pada tingkat Manual Test Case ID** — 21 Full Coverage, 6 Partial Coverage, dan 0 Not Automated. Langkah PDF pada enam ID parsial berstatus Not Automated. Pemeriksaan tata letak dan gambar juga belum diotomasi karena project tidak memiliki visual baseline yang tervalidasi lintas browser.

**Asumsi business rules**

- Checkout memerlukan minimal satu item. Saat Cart kosong, tombol Checkout dinonaktifkan atau aplikasi tetap di Cart dengan pesan validasi yang relevan.
- Input satu spasi pada field wajib diperlakukan seperti field kosong setelah trimming. Saat ketiga field kosong atau hanya berisi spasi, Expected Result mengikuti urutan validasi First Name.
- Status gagal pada dua aturan tersebut berarti perilaku aktual berbeda dari test design. Konfirmasi business rules dibutuhkan sebelum membuat kesimpulan defect.
