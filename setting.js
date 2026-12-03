/* SC RUVEYYY
BASE : RUBEYH
RECODE : RUVEY
CREACOT : RUVEY
FIX BY : RUVEY
*/

const fs = require('fs')
const chalk = require('chalk')

global.owner = "RUVEY"
global.namabot = "RUVEY"
global.botname = "RUVEY"
global.autoJoin = false
global.thumb = fs.readFileSync("./all/image/foto.jpg")
global.codeInvite = "FwtMxovJqW3Jj55x524hjT"
global.sessionName = 'session' 
global.save = "View"
global.tekspushkon = ""
global.tekspushkonv2 = ""
global.packname = ""
global.author = "Sticker By Ruvey"
global.namastore = "Ruvey"
global.qris = "./all/image/qris.jpg"
global.image = "./all/image/foto.jpg"
global.linkgc = ""

// --- PAYMENT MANUAL ---
global.nodana = "083897441426"
global.nogopay = "Gapunya"
global.noovo = "Gapunya"

// --- CONFIG PAKASIR (OTOMATIS) ---
// Masukkan data dari dashboard Pakasir kamu
global.pakasir_project = "rayyan-sayyid" 
global.pakasir_api = "jPQNZHqXSxYxanbmxc8FfPOv61oyrC"

const mess = {
   wait: "Tunggu Bang Lagi Saya Proses",
   success: "Succes Bang Ken✔️",
   save: "𝕊𝕌𝕂𝕊𝔼𝕊 𝕊𝔸𝕍𝔼 ℕ𝕆𝕄𝔼ℝ 𝕆𝕋𝕆𝕄𝔸𝕋𝕀𝕊",
   on: "Sudah Aktif", 
   off: "Sudah Off",
   query: {
       text: "Teks Nya Mana Kak?",
       link: "Link Nya Mana Kak?",
   },
   error: {
       fitur: "Mohon Maaf Kak Fitur Eror Silahkan Chat Developer Bot Agar Bisa Segera Diperbaiki",
   },
   only: {
       group: "Fitur Nya Cuman Bisa Di Dalem Grup Yah Bang",
       private: "Di Chat Pribadi Bang Dip Biar Bisa Di Pake",
       owner: "Ga Usah Pake Fitur Ini Asu Lu Bukan Bang Ken",
       admin: "Ga Usah Pake Fitur Ini Asu Lu Bukan Bang Ken",
       badmin: "Maaf Kak Kaya Nya Kakak Tidak Bisa Menggunakan Fitur Ini Di Karenakan Bot Bukan Admin Group",
       premium: "Maaf Kamu Belum Jadi User Premium Untuk Menjadi User Premium Silahkan Beli Ke Owner Dengan Cara Ketik .owner",
   }
}

global.mess = mess
//=================================================//
global.limitawal = {
    premium: "Infinity",
    free: 100
}
//=================================================//
let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(chalk.redBright(`Update'${__filename}'`))
	delete require.cache[file]
	require(file)
})