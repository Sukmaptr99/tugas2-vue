new Vue({
  el: '#app',
  data: {
    // Diambil dari struktur dummy dataBahanAjar.js
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
      { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
      { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
      { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" }
    ],
    
    // State Filter & Sorting
    filterUpbjj: '',
    filterKategori: '',
    filterStatusKhusus: '',
    sortBy: 'judul',

    // Form Input Model
    formInput: {
      kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: ''
    },
    isEditMode: false,
    errors: {} // Menyimpan log validasi
  },

  // Watcher: Memantau perubahan filter UT-Daerah untuk me-reset Kategori jika berubah
  watch: {
    filterUpbjj(newVal) {
      this.filterKategori = ''; // Reset dependent filter saat parent filter berubah
      console.log(`Watcher Mendeteksi: Filter UPBJJ berganti ke -> ${newVal}`);
    }
  },

  // Computed Property untuk filtering dan sorting data (Tanpa Recompute tak perlu)
  computed: {
    filteredStok() {
      let hasil = [...this.stok];

      // 1. Filter berdasar UPBJJ Daerah
      if (this.filterUpbjj) {
        hasil = hasil.filter(item => item.upbjj === this.filterUpbjj);
      }
      // 2. Filter berdasar Kategori
      if (this.filterKategori) {
        hasil = hasil.filter(item => item.kategori === this.filterKategori);
      }
      // 3. Filter Khusus Re-order (stok < safety OR stok == 0)
      if (this.filterStatusKhusus === 'warning') {
        hasil = hasil.filter(item => item.qty < item.safety || item.qty === 0);
      }

      // 4. Pengurutan Data (Sorting)
      hasil.sort((a, b) => {
        if (this.sortBy === 'qty' || this.sortBy === 'harga') {
          return a[this.sortBy] - b[this.sortBy];
        } else {
          return a.judul.localeCompare(b.judul);
        }
      });

      return hasil;
    }
  },

  methods: {
    resetFilter() {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterStatusKhusus = '';
      this.sortBy = 'judul';
    },
    
    validasiForm() {
      this.errors = {};
      if (!this.formInput.kode) this.errors.kode = 'Kode Mata Kuliah wajib diisi!';
      if (!this.formInput.judul) this.errors.judul = 'Judul Buku wajib diisi!';
      return Object.keys(this.errors).length === 0;
    },

    simpanData() {
      if (!this.validasiForm()) return;

      if (this.isEditMode) {
        // Logika Update data
        const index = this.stok.findIndex(item => item.kode === this.formInput.kode);
        if (index !== -1) {
          this.$set(this.stok, index, { ...this.formInput });
          alert('Data Stok berhasil diupdate!');
        }
        this.batalEdit();
      } else {
        // Logika Tambah Baru
        // Proteksi jika kode sudah ada
        const cekKode = this.stok.find(item => item.kode === this.formInput.kode);
        if (cekKode) {
          this.errors.kode = 'Kode Buku sudah terdaftar!';
          return;
        }
        this.stok.push({ ...this.formInput });
        alert('Data Stok Baru berhasil ditambahkan!');
        this.clearForm();
      }
    },

    editData(item) {
      this.isEditMode = true;
      this.formInput = { ...item };
    },

    batalEdit() {
      this.isEditMode = false;
      this.clearForm();
    },

    clearForm() {
      this.formInput = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
      this.errors = {};
    }
  }
});