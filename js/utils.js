/* utils.js - fungsi bantu umum (format & keamanan tampilan) */
const Util = {
  esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  rupiah(n) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
  },
  tanggal(iso) {
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'Asia/Jakarta' }).format(new Date(iso));
  },
  kategoriLabel(k) {
    return { konser: 'Konser', market: 'Pop-up market', workshop: 'Workshop' }[k] || k;
  }
};
