# AddMath SPM

Laman web (PWA) latihan Matematik Tambahan KSSM Tingkatan 4 dan 5.

Alamat: https://aplikasia.github.io/addmath/

## Ciri
- Daftar tingkatan dan bab yang sudah diajar di sekolah (boleh melangkau bab).
- Nota ringkas setiap subtajuk: isi penting, rumus, contoh, tips mengingat.
- 72 penjana soalan (18 bab) dengan jalan kerja penuh langkah demi langkah dan tanda markah K/N.
- Tahap penguasaan setiap kemahiran (Belum, Cuba, Biasa, Mahir, Kuasai) dan TP1–TP6 setiap bab.
- Latihan harian, kertas Trial SPM (pilih bab Tingkatan 4 dan 5), graf kuadratik interaktif.
- Log masuk Google (Firebase) atau tanpa akaun; papan pemuka guru dengan kod kelas.

## Fail
- `lib.js`: alat matematik dan pembentuk pilihan jawapan.
- `t4a.js`, `t4b.js`, `t5.js`: nota dan penjana soalan setiap bab.
- `app.js`, `style.css`, `index.html`: aplikasi.
- `firestore.rules`: peraturan Firestore GABUNGAN (MyPrompter + AddMath) untuk projek `myprompter-c8014`.

## Tetapan
Projek Firebase dikongsi dengan MyPrompter. Tampal `firestore.rules` di
https://console.firebase.google.com/project/myprompter-c8014/firestore/rules dan tekan Publish.

Format jalan kerja dan pembahagian markah ialah panduan, bukan skema rasmi SPM. Kandungan perlu disemak guru.
