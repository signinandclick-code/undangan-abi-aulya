# Layanan Ucapan Tamu Abi & Aulya

GitHub Pages menyajikan undangan. Layanan Python ini menerima dan membaca
ucapan dari formulir, dengan SQLite untuk menyimpan nama dan pesan. Tidak
ada paket Python tambahan. Gunakan Python 3 dan SQLite 3.38 atau lebih baru.

Instalasi pada server undangan:

```sh
sudo install -D -m 0644 server.py /usr/local/lib/abi-aulya-guestbook/server.py
sudo install -m 0644 abi-aulya-guestbook.service /etc/systemd/system/abi-aulya-guestbook.service
sudo systemctl daemon-reload
sudo systemctl enable --now abi-aulya-guestbook.service
tailscale funnel --bg --https=8443 --set-path=/ucapan-abi-aulya http://127.0.0.1:8197
```

Layanan tetap berjalan setelah komputer server dinyalakan ulang. Pertahankan
direktori data `/var/lib/abi-aulya-guestbook` saat memperbarui kode. Jika domain
web berganti, atur `GUESTBOOK_ORIGIN` dengan origin HTTPS yang baru dan ubah
`data-endpoint` pada formulir jika URL layanan juga berubah.
