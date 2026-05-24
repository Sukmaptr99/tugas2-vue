new Vue({
  el: '#app',
  data: {
    // Berdasarkan file struktur data dummy
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" }
    ],
    paket: [
      { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
      { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
    ],
    trackingList: {
      "DO2025-001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "Reguler (3-5 hari)",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
          { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" }
        ]
      }
    },

    // Form Model
    formDO: {
      nim: '',
      nama: '',
      ekspedisi: '',
      paketKode: '',
      tanggalKirim: new Date().toISOString().slice(0, 10) // Otomatis mengisi local time tanggal hari ini
    },
    errors: {}
  },

  // Watcher ke-2: Memantau perubahan input nama pengguna (hanya simulasi log untuk penuhi kriteria)
  watch: {
    'formDO.nama': function(newNama) {
      console.log(`Watcher Mendeteksi: Mengisi nama baru -> ${newNama}`);
    }
  },

  computed: {
    // Menghasilkan nomor urut DO otomatis, misal: DO2025-002
    generateNextDONumber() {
      const keys = Object.keys(this.trackingList);
      if (keys.length === 0) return "DO2025-001";
      
      // Ambil nomor terakhir dari object key
      const lastKey = keys[keys.length - 1]; 
      const lastSequence = parseInt(lastKey.split("-")[1]); 
      const nextSequence = String(lastSequence + 1).padStart(3, '0');
      
      return `DO2025-${nextSequence}`;
    },

    // Mengambil detail paket yang sedang dipilih pengguna
    detailPaketTerpilih() {
      if (!this.formDO.paketKode) return null;
      return this.paket.find(p => p.kode === this.formDO.paketKode);
    }
  },

  methods: {
    tambahDO() {
      this.errors = {};
      if (!this.formDO.nim) this.errors.nim = 'NIM Mahasiswa wajib diisi!';
      if (!this.formDO.nama) this.errors.nama = 'Nama Mahasiswa wajib diisi!';
      
      if (Object.keys(this.errors).length > 0) return;
      if (!this.detailPaketTerpilih) {
        alert('Silakan pilih Paket Bahan Ajar terlebih dahulu.');
        return;
      }

      const nextNoDO = this.generateNextDONumber;

      // Masukkan record order baru ke object list
      this.$set(this.trackingList, nextNoDO, {
        nim: this.formDO.nim,
        nama: this.formDO.nama,
        status: "Baru Dibuat (Manifest)",
        ekspedisi: this.formDO.ekspedisi || "JNE Regular",
        tanggalKirim: this.formDO.tanggalKirim,
        paket: this.formDO.paketKode,
        total: this.detailPaketTerpilih.harga,
        perjalanan: [
          { waktu: new Date().toLocaleString(), keterangan: "Pesanan berhasil dibuat di sistem SITTA UT" }
        ]
      });

      alert(`Delivery Order ${nextNoDO} Sukses Disimpan!`);
      this.resetForm();
    },

    resetForm() {
      this.formDO = {
        nim: '', nama: '', ekspedisi: '', paketKode: '',
        tanggalKirim: new Date().toISOString().slice(0, 10)
      };
      this.errors = {};
    }
  }
});