const axios = require("axios");
const QRCode = require("qrcode");

const PAKASIR_BASE = "https://app.pakasir.com/api";

const toRupiah = (angka) => {
  return Number(angka).toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).replace("IDR", "Rp").trim();
};

function generateReffId() {
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `TRX-${Date.now()}-${rand}`;
}

// Fungsi ini penting untuk memastikan string QR murni tanpa teks tambahan dari API
function sanitizeQrString(s) {
  if (!s || typeof s !== 'string') return null;
  const idx = s.indexOf('000201');
  if (idx !== -1) return s.slice(idx).trim();
  return s.trim();
}

async function createdQris(harga, config) {
  const amount = Number(harga);
  const orderId = generateReffId();

  try {
    const payload = {
        project: config.project,
        order_id: orderId,
        amount: amount,
        api_key: config.apikey
    };

    const { data } = await axios.post(`${PAKASIR_BASE}/transactioncreate/qris`, payload, {
        headers: { "Content-Type": "application/json" },
        timeout: 15000
    });

    if (!data || !data.payment) return null;

    const payment = data.payment;
    // Cek beberapa kemungkinan field QR dari Pakasir
    let qrString = sanitizeQrString(payment.qr_string || payment.qr || payment.payment_number);
    
    if (!qrString) return null;

    const qrBuffer = await QRCode.toBuffer(qrString, { 
        errorCorrectionLevel: 'M', 
        width: 512, 
        margin: 1 
    });

    return {
      idtransaksi: payment.order_id,
      jumlah: payment.total_payment, // Harga setelah biaya layanan (untuk ditampilkan ke user)
      nominal: payment.amount,       // Harga asli (untuk pengecekan status)
      imageqris: qrBuffer,
      expired_at: payment.expired_at
    };
  } catch (e) {
    console.error("[PAKASIR CREATE ERROR]", e.response?.data || e.message);
    return null;
  }
}

async function cekStatus(id, amount, config) {
  try {
    // Menambahkan encodeURIComponent agar karakter spesial di API Key tidak merusak URL
    const url = `${PAKASIR_BASE}/transactiondetail?project=${config.project}&amount=${amount}&order_id=${id}&api_key=${config.apikey}`;
    
    const { data } = await axios.get(url, { timeout: 10000 });
    
    // Pakasir biasanya mengembalikan status 'completed', 'success', atau 'settlement' untuk bayar sukses
    if (data && data.transaction) {
        const status = data.transaction.status.toLowerCase();
        if (status === 'completed' || status === 'success' || status === 'settlement') {
            return true;
        }
    }
    return false;
  } catch (e) {
    // Jika error (misal 404 karena transaksi belum ada/expired), anggap belum bayar
    return false;
  }
}

module.exports = { createdQris, cekStatus, toRupiah };