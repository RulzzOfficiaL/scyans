const fs = require('fs')
const pinDB = fs.existsSync('./all/database/pinmsg.json')
    ? JSON.parse(fs.readFileSync('./all/database/pinmsg.json'))
    : {}
const chalk = require('chalk')

module.exports = xwyrken = async (xwyrken, m, chatUpdate, store) => {
  try {
   
// ===== FUNCTION CEK ACC (WAJIB) =====
const isAccOn = (jid) => {
  try {
    const data = iJSON.parse(require('fs').readFileSync('./all/database/group-setting.json'))
    return data[jid]?.accNotif === true
  } catch {
    return false
  }
}

// ===== EVENT ACC =====
if (!global.accNotif) {
  global.accNotif = true

  xwyrken.ev.on('group-participants.update', async (anu) => {
  console.log('GROUP UPDATE:', anu)

  try {

      if (!['add', 'promote', 'demote'].includes(anu.action)) return

      const metadata = await xwyrken.groupMetadata(anu.id)
      const groupName = metadata.subject

      // ===== PROMOTE ADMIN =====
      if (anu.action === 'promote') {
  for (const user of anu.participants) {
    const admin = anu.author || user

    console.log('KIRIM PROMOTE')

    await xwyrken.sendMessage(anu.id, {
      text: `👑 *PROMOTE ADMIN*

👤 User : @${user.split('@')[0]}
👮 Oleh : @${admin.split('@')[0]}
🏷 Grup : ${groupName}`,
      mentions: [user, admin]
    })
  }
  return
}

      // ===== DEMOTE ADMIN =====
      if (anu.action === 'demote') {
  for (const user of anu.participants) {
    const admin = anu.author || user

    console.log('KIRIM DEMOTE')

    await xwyrken.sendMessage(anu.id, {
      text: `❌ *DEMOTE ADMIN*

👤 User : @${user.split('@')[0]}
👮 Oleh : @${admin.split('@')[0]}
🏷 Grup : ${groupName}`,
      mentions: [user, admin]
    })
  }
  return
}

      // ===== ACC MEMBER =====
      if (!isAccOn(anu.id)) return

      for (let user of anu.participants) {
        let admin = anu.author || user

        await xwyrken.sendMessage(anu.id, {
          text: `🔔 *ACC MEMBER BARU*

👤 Member : @${user.split('@')[0]}
👮 Di-ACC Oleh : @${admin.split('@')[0]}
🏷 Grup : ${groupName}`,
          mentions: [user, admin]
        })
      }

    } catch (err) {
      console.log('Error ACC:', err)
    }
  })
}
      
    const { jidNormalizedUser } = require('@whiskeysockets/baileys')

    const from = m.key.remoteJid
    const body =
  m.message?.conversation ||
  m.message?.extendedTextMessage?.text ||
  m.message?.imageMessage?.caption ||
  m.message?.videoMessage?.caption ||
  ''
    console.log('MASUK:', body)
    const prefix = '.'
    let command = body.startsWith(prefix) ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase() : ''
    const args = body.trim().split(/ +/).slice(1)

    // ====== DETEKSI TOMBOL (BACK DLL) ======
if (m.message?.buttonsResponseMessage) {
    const btn = m.message.buttonsResponseMessage.selectedButtonId
    if (btn) {
        command = btn.toLowerCase()   // override command dari tombol
    }
}
      
//---------------------------------      
     
// ======================================

const fs = require('fs')

    const isGroup = jidNormalizedUser(from).endsWith('@g.us')

    // Ambil hanya ID pengirim
    function getSenderOnly(m) {
      const id = m.key.participant || m.key.remoteJid
      return id.includes('@') ? id : id + '@s.whatsapp.net'
    }
    const sender = getSenderOnly(m)

    const { readFileSync, writeFileSync, existsSync } = require('fs')
    const datamemberFile = './all/database/datamember.json'
    const infoFile = './all/database/info.json'
    const antilinkFile = './all/database/antilink.json'
    const antilinkDB = fs.existsSync(antilinkFile) ? JSON.parse(fs.readFileSync(antilinkFile)) : {}
    const antitagFile = './all/database/antitag.json'

let antitagDB = {}
if (fs.existsSync(antitagFile)) {
  antitagDB = JSON.parse(fs.readFileSync(antitagFile))
}
 
      //----+16161-6161+1++++1+17171
      if (!global.lastList) global.lastList = {}

if (m.text && /K\s*:|B\s*:/i.test(m.text)) {
    global.lastList[sender] = m.text
}
    
    // ACC NOTIF GB -_-_-_-_-_-_-_-_-
const settingPath = './all/database/group-setting.json'

// load database
let groupSetting = JSON.parse(fs.readFileSync(settingPath))

// save function
const saveSetting = () => {
  fs.writeFileSync(settingPath, JSON.stringify(groupSetting, null, 2))
}

    // ===== SELF KODE =====
    
    let selfData = JSON.parse(fs.readFileSync('./all/database/self.json'))

// OWNER (sesuai nomor kamu)
const owner = '6282343033107@s.whatsapp.net'

// 🔒 PROTEKSI SELF (ANTI ERROR)
if (selfData.self === true && sender !== owner) {
  if (command) {
    return m.reply('❌ Bot di kunci oleh owner')
  }
}

//geseran logaritma
if (
global.geseran &&
global.geseran[m.chat] &&
m.text &&
!m.text.startsWith(prefix)
) {

const fs = require('fs')
const sesi = global.geseran[m.chat]

if (!m.sender) return
if (m.key.fromMe) return

// abaikan command bot
if (m.text.startsWith(prefix)) return

// stop jika sudah penuh
if (sesi.data.length >= sesi.target) return

const nomor = m.sender
const teks = m.text.trim().toUpperCase()

if (/^[\p{Extended_Pictographic}\p{Emoji_Presentation}]/u.test(teks)) return

// skip nomor yang sudah masuk
if (sesi.data.find(v => v.jid === nomor)) return

sesi.data.push({
jid: nomor,
text: teks
})

// =====================
// UPDATE USERDATA
// =====================

const userFile = './database/userdata.json'

const userData = fs.existsSync(userFile)
? JSON.parse(fs.readFileSync(userFile))
: {}

const owner = sesi.owner

if (!userData[owner])
userData[owner] = { saldo: {} }

if (!userData[owner].saldo)
userData[owner].saldo = {}

userData[owner].saldo[teks] =
(userData[owner].saldo[teks] || 0) + sesi.nominal

fs.writeFileSync(
userFile,
JSON.stringify(userData, null, 2)
)

// =====================
// SAVE LOG
// =====================

const logData = fs.existsSync(sesi.logFile)
? JSON.parse(fs.readFileSync(sesi.logFile))
: {}

logData[nomor] = {
text: teks,
nominal: sesi.nominal,
time: Date.now()
}

fs.writeFileSync(
sesi.logFile,
JSON.stringify(logData, null, 2)
)

// =====================
// FULL SLOT
// =====================

if (sesi.data.length >= sesi.target) {

await xwyrken.groupSettingUpdate(
m.chat,
'announcement'
)

const totalSaldo = Object.values(userData[owner]?.saldo || {})
.reduce((a, b) => a + Number(b || 0), 0)

let hasil =
`三⟢ *Geseran Berhasil*\n\n` +
`👥 *Target* : ${sesi.target}\n` +
`💰 *Saldo* : ${totalSaldo}\n\n`

for (const d of sesi.data) {
  hasil +=
`𐙚 *${d.text}* ${sesi.nominal} @${d.jid.split('@')[0]}\n`
}


await xwyrken.sendMessage(m.chat, {
text: hasil,
mentions: sesi.data.map(v => v.jid)
})

delete global.geseran[m.chat]
}

}
    // ===== LOCK PERAKAN =====
const lockFile = './all/database/lock.json'

if (!existsSync(lockFile)) {
  writeFileSync(lockFile, JSON.stringify({ wpkWpb: false }, null, 2))
}

let lockData = JSON.parse(readFileSync(lockFile))
    const listPath = './all/database/list.json'
if (!existsSync(listPath)) {
  writeFileSync(listPath, JSON.stringify({}))
}
let listData = JSON.parse(readFileSync(listPath))
    const antilinkMode = antilinkDB[jidNormalizedUser(from)]

    const linkRegex = /\b((https?:\/\/|ftp:\/\/)[^\s]+|(www\.)[^\s]+|[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+([\/?#][^\s]*)?)\b/i

if (!m.key.fromMe && isGroup && antilinkMode && linkRegex.test(body)) {
  const groupMetadata = await xwyrken.groupMetadata(from)
  const groupAdmins = groupMetadata.participants
    .filter(p => p.admin !== null)
    .map(p => p.jid)

  const botNumber = xwyrken.user.id.split(':')[0] + '@s.whatsapp.net'
  const botIsAdmin = groupAdmins.includes(botNumber)
  const senderIsAdmin = groupAdmins.includes(sender)

  // ===== ANTILINK1 (member saja) =====
  if (antilinkMode === 'antilink1' && botIsAdmin && !senderIsAdmin) {
    await xwyrken.sendMessage(from, {
      delete: {
        remoteJid: from,
        fromMe: false,
        id: m.key.id,
        participant: sender
      }
    })
  }

  // ===== ANTILINK2 (admin & member) =====
  if (antilinkMode === 'antilink2' && botIsAdmin) {
    await xwyrken.sendMessage(from, {
      delete: {
        remoteJid: from,
        fromMe: false,
        id: m.key.id,
        participant: sender
      }
    })
  }
}
    
     
    // Buat folder kalau belum ada
    if (!fs.existsSync('./database')) fs.mkdirSync('./database')

    // Cek dan buat file info.json kalau belum ada
    if (!fs.existsSync(infoFile)) {
      const defaultInfo = {
        admin: 'CHULO',
        dev: 'INFINIX HOT 10S',
        roll: 'GOOGLE, WIB',
        dana: '085789823551'
      }
      fs.writeFileSync(infoFile, JSON.stringify(defaultInfo, null, 2))
    }

    // 🧠 Simpan nomor otomatis saat ada member join grup
    const _chatJoinListener = async (xwyrken, m) => {
      try {
        const from = m.key.remoteJid
        const isGroup = jidNormalizedUser(from).endsWith('@g.us')
        if (!isGroup) return

        const mtext = m.message?.extendedTextMessage?.text || m.message?.conversation || ''
        const joinPattern = /^\+62\s?\d{3,4}[\s-]?\d{3,4}[\s-]?\d{3,4} bergabung menggunakan invite link$/i

        if (joinPattern.test(mtext)) {
          const nomor = mtext.match(/\+62\s?\d{3,4}[\s-]?\d{3,4}[\s-]?\d{3,4}/)[0]
            .replace(/\s|-/g, '')
            .replace('+', '')

          let db = []
          if (existsSync(datamemberFile)) db = JSON.parse(readFileSync(datamemberFile))
          if (!db.includes(nomor)) {
            db.push(nomor)
            writeFileSync(datamemberFile, JSON.stringify(db))
            console.log(`✅ Nomor baru tersimpan: ${nomor}`)
          }
        }
      } catch (e) {
        console.log('❌ Error simpan nomor:', e)
      }
    }

    await _chatJoinListener(xwyrken, m)

    const ownerFile = './all/database/owner.json'
    const ownerDB = fs.existsSync(ownerFile) ? JSON.parse(fs.readFileSync(ownerFile)) : []  
    const premFile = './all/database/premium.json'
const expireFile = './all/database/premexpire.json'

const prem = fs.existsSync(premFile) ? JSON.parse(fs.readFileSync(premFile)) : []
const expireDB = fs.existsSync(expireFile) ? JSON.parse(fs.readFileSync(expireFile)) : {}

// auto hapus premium yang sudah expired
for (const user in expireDB) {
  if (Date.now() > expireDB[user]) {
    const idx = prem.indexOf(user)
    if (idx !== -1) prem.splice(idx, 1)
    delete expireDB[user]
    fs.writeFileSync(premFile, JSON.stringify(prem, null, 2))
    fs.writeFileSync(expireFile, JSON.stringify(expireDB, null, 2))
  }
}

// cek status premium
const isPremium = prem.includes(sender) || expireDB[sender]
    const isOwner =
ownerDB.includes(sender.split('@')[0])
    const reply = (text, opt = {}) => xwyrken.sendMessage(from, { text, ...opt }, { quoted: m })
    
    if (!m.isGroup) return
    // ========== COMMAND ========== /
    switch (command) {
    case 'self': {
  const owner = '6281977476095@s.whatsapp.net'
  if (sender !== owner) return m.reply('❌ Khusus owner.')

  selfData.self = true
  fs.writeFileSync('./all/database/self.json', JSON.stringify(selfData, null, 2))

  m.reply('✅ Bot sekarang mode *SELF*')
}
break
case 'public':
case 'bukaself': {
  const owner = '6281977476095@s.whatsapp.net'
  if (sender !== owner) return m.reply('❌ Khusus owner.')

  selfData.self = false
  fs.writeFileSync('./all/database/self.json', JSON.stringify(selfData, null, 2))

  m.reply('✅ Bot sekarang mode *PUBLIC*')
}
break
      case 'listsewa': {
  const teks = `*SEWA BOT BY YANS*

-1d : 2.000
-3d : 5.000
-7d : 10.000
-14d : 15.000
-permanen : 20.000

> Pembaran ketik .beliprem 628*** 1d
*Link GB bot :*
https://chat.whatsapp.com/BFFoM3sonYP0xnxBaYokY8?mode=gi_t`
  reply(teks)
  }
  break
case 'lb':
case 'lk': {
  if (!isPremium) {
    await xwyrken.sendMessage(m.chat, {
      react: { text: "❌", key: m.key }
    })
    return
  }

  if (!isGroup) return

  const fs = require("fs")
  const listFile = "./all/database/kblist.json"

  const kbData = fs.existsSync(listFile)
    ? JSON.parse(fs.readFileSync(listFile))
    : {}

  const id = sender
  kbData[id] ??= { B: {}, K: {} }

  // ==============================
  // NAMA
  // ==============================
  const namaRaw = args[0]

  if (!namaRaw) {
    return reply(
      `Format:\n` +
      `.${command} NAMA JUMLAH\n` +
      `.${command} NAMA JUMLAH LF\n\n` +
      `Atau reply pesan:\n` +
      `.${command} NAMA\n` +
      `.${command} NAMA LF\n\n` +
      `Contoh:\n` +
      `.${command} YANS 20\n` +
      `.${command} YANS 20LF\n` +
      `Reply "K13" lalu:\n` +
      `.${command} CUKI LF`
    )
  }

  const nama = namaRaw.toUpperCase()

  // ==============================
  // AMBIL ARGUMEN SETELAH NAMA
  // ==============================
  const argJumlah = args[1]
    ? args[1].toLowerCase()
    : ""

  const suffixAllowed = [
    "lf",
    "p",
    "tw",
    "o",
    "b",
    "tf",
    "qr",
    "s"
  ]

  let jumlahRaw = ""
  let suffixRaw = ""

  // ==============================
  // .lk YANS 20
  // .lk YANS 20LF
  // ==============================
  if (argJumlah) {

    // Angka + suffix, contoh 20LF
    const matchArg = argJumlah.match(
      /^(\d+)\s*(lf|p|tw|o|b|tf|qr|s)?$/i
    )

    if (matchArg) {
      jumlahRaw = matchArg[1]
      suffixRaw = matchArg[2]
        ? matchArg[2].toLowerCase()
        : ""
    }

    // Kalau argumen hanya suffix:
    // .lk YANS LF
    else if (suffixAllowed.includes(argJumlah)) {
      suffixRaw = argJumlah
    }

    // Kalau bukan angka dan bukan suffix
    else {
      return reply(
        `⚠️ Jumlah tidak valid.\n\n` +
        `Contoh:\n` +
        `.${command} YANS 20\n` +
        `.${command} YANS 20LF`
      )
    }
  }

  // ==============================
  // KALAU JUMLAH TIDAK ADA
  // AMBIL DARI PESAN REPLY
  // ==============================
  if (!jumlahRaw) {
    const quoted = m.quoted

    if (quoted) {
      jumlahRaw =
        quoted.text ||
        quoted.body ||
        quoted.caption ||
        quoted.msg?.conversation ||
        quoted.msg?.extendedTextMessage?.text ||
        quoted.msg?.imageMessage?.caption ||
        quoted.msg?.videoMessage?.caption ||
        ""

      jumlahRaw = String(jumlahRaw).trim()
    }
  }

  // ==============================
  // JUMLAH MASIH TIDAK ADA
  // ==============================
  if (!jumlahRaw) {
    return reply(
      `⚠️ Jumlah tidak ditemukan.\n\n` +
      `Contoh:\n` +
      `.${command} YANS 20\n\n` +
      `Atau reply pesan seperti:\n` +
      `K13\n` +
      `lalu:\n` +
      `.${command} YANS LF`
    )
  }

  // ==============================
// BACA PESAN REPLY
// ==============================
const text = String(jumlahRaw)
  .toUpperCase()
  .replace(/[\*_`]/g, "")
  .trim()

// ==============================
// AMBIL ANGKA SAJA DARI REPLY
// ==============================
// Contoh:
// B13          → 13
// b 13 bg      → 13
// K13          → 13
// K 13 halo    → 13
// nomor 13 ya  → 13
// 13           → 13

const matchAngka = text.match(/\d+/)

if (!matchAngka) {
  return reply(
    `⚠️ Angka tidak ditemukan.\n\n` +
    `Reply pesan yang memiliki angka.\n\n` +
    `Contoh:\n` +
    `B13\n` +
    `b 13 bg\n` +
    `K 20 halo`
  )
}

const jumlah = parseInt(matchAngka[0])

// ==============================
// CARI SUFFIX DARI REPLY
// ==============================
// Contoh:
// K13LF → LF
// B20 QR → QR
// b 13 bg → tidak ada suffix

// ==============================
// CARI SUFFIX DARI REPLY
// ==============================
// B / K di awal pesan hanya penanda sisi,
// JANGAN dianggap sebagai suffix.
//
// Contoh:
// B 13 yans list → hanya 13
// K 20 bg        → hanya 20
// B13            → hanya 13
// K13LF          → 13 + LF

let suffixDariReply = ""

// Hanya baca suffix yang menempel setelah angka
const suffixMatch = text.match(
  /\d+\s*(LF|P|TW|O|B|TF|QR|S)\b/i
)

if (suffixMatch) {
  suffixDariReply = suffixMatch[1].toLowerCase()
}

  // ==============================
  // SUFFIX
  // ==============================
  // Prioritas:
  // .lk YANS 20LF → LF dari command
  //
  // .lk YANS LF + reply K13 → LF dari command
  //
  // .lk YANS + reply K13LF → LF dari pesan
  const huruf = suffixRaw || suffixDariReply

  if (isNaN(jumlah) || jumlah <= 0) {
    return reply("⚠️ Jumlah harus angka > 0")
  }

  // ==============================
  // TENTUKAN SISI
  // ==============================
  const sisi = command === "lb"
    ? "B"
    : "K"

  const sebelum = kbData[id][sisi][nama]

  // ==============================
  // SIMPAN
  // ==============================
  kbData[id][sisi][nama] = {
    jumlah,
    huruf
  }

  fs.writeFileSync(
    listFile,
    JSON.stringify(kbData, null, 2)
  )

  // ==============================
  // REACTION
  // ==============================
  const reactEmoji = sebelum ? "🔁" : "✅"

  await xwyrken.sendMessage(m.chat, {
    react: {
      text: reactEmoji,
      key: m.key
    }
  })
}
break    
case 'clist': {
  // 🔒 CEK PREMIUM
  if (!isPremium) {
    await xwyrken.sendMessage(m.chat, {
      react: { text: "❌", key: m.key }
    })
    return
  }

  if (!isGroup) return

  const fs = require("fs")
  const listFile = "./all/database/kblist.json"

  const kbData = fs.existsSync(listFile)
    ? JSON.parse(fs.readFileSync(listFile))
    : {}

  const id = sender
  const data = kbData[id]

  if (!data || (
    !Object.keys(data.B || {}).length &&
    !Object.keys(data.K || {}).length
  )) {
    return reply("⚠️ List KB masih kosong.")
  }

  // ===== ambil semua nama =====
  const allNames = [
    ...Object.keys(data.B || {}),
    ...Object.keys(data.K || {})
  ]

  const maxLen = allNames.length
    ? Math.max(...allNames.map(n => n.length))
    : 5

  const pad = (str) => str + " ".repeat(maxLen - str.length + 2)

  // helper format nilai: 100 / 100LF
  const formatVal = (v) => {
    if (typeof v === "number") return String(v) // support data lama
    if (typeof v === "object" && v !== null) {
      return String(v.jumlah) + (v.huruf ? v.huruf.toUpperCase() : "")
    }
    return "-"
  }

  let out = ""

// ===== BESAR =====
out += "BESAR :\n"

const besar = Object.entries(data.B || {})
  .sort((a, b) => {
    const jumlahA = typeof a[1] === "object" ? Number(a[1].jumlah) || 0 : Number(a[1]) || 0
    const jumlahB = typeof b[1] === "object" ? Number(b[1].jumlah) || 0 : Number(b[1]) || 0
    return jumlahB - jumlahA
  })

if (besar.length) {
  for (const [n, v] of besar) {
    out += `${n} ${formatVal(v)}\n`
  }
} else {
  out += "-\n"
}

// ===== KECIL =====
out += "\nKECIL :\n"

const kecil = Object.entries(data.K || {})
  .sort((a, b) => {
    const jumlahA = typeof a[1] === "object" ? Number(a[1].jumlah) || 0 : Number(a[1]) || 0
    const jumlahB = typeof b[1] === "object" ? Number(b[1].jumlah) || 0 : Number(b[1]) || 0
    return jumlahB - jumlahA
  })

if (kecil.length) {
  for (const [n, v] of kecil) {
    out += `${n} ${formatVal(v)}\n`
  }
} else {
  out += "-\n"
}

await xwyrken.sendMessage(from, { text: out.trim() })
}
break 
 case 'list': {
  // 🔒 CEK PREMIUM
  if (!isPremium) {
    await xwyrken.sendMessage(m.chat, {
      react: { text: "❌", key: m.key }
    })
    return
  }

  if (!isGroup) return

  const fs = require("fs")
  const listFile = "./all/database/kblist.json"

  const kbData = fs.existsSync(listFile)
    ? JSON.parse(fs.readFileSync(listFile))
    : {}

  const id = sender
  const data = kbData[id]

  if (!data || (
    !Object.keys(data.B || {}).length &&
    !Object.keys(data.K || {}).length
  )) {
    return reply("⚠️ List KB masih kosong.")
  }

  // ===== FORMAT NILAI =====
  const formatVal = (v) => {
    if (typeof v === "number") return String(v)

    if (typeof v === "object" && v !== null) {
      return String(v.jumlah) + (v.huruf ? v.huruf.toUpperCase() : "")
    }

    return "-"
  }

  let out = ""

  // =====================================================
  // BESAR
  // =====================================================

  out += "BESAR :\n"

  const besar = Object.entries(data.B || {})
    .sort((a, b) => {
      const jumlahA =
        typeof a[1] === "object"
          ? Number(a[1].jumlah) || 0
          : Number(a[1]) || 0

      const jumlahB =
        typeof b[1] === "object"
          ? Number(b[1].jumlah) || 0
          : Number(b[1]) || 0

      return jumlahB - jumlahA
    })

  if (besar.length) {
    for (const [n, v] of besar) {
      out += `${n} ${formatVal(v)}\n`
    }
  } else {
    out += "-\n"
  }

  // =====================================================
  // KECIL
  // =====================================================

  out += "\nKECIL :\n"

  const kecil = Object.entries(data.K || {})
    .sort((a, b) => {
      const jumlahA =
        typeof a[1] === "object"
          ? Number(a[1].jumlah) || 0
          : Number(a[1]) || 0

      const jumlahB =
        typeof b[1] === "object"
          ? Number(b[1].jumlah) || 0
          : Number(b[1]) || 0

      return jumlahB - jumlahA
    })

  if (kecil.length) {
    for (const [n, v] of kecil) {
      out += `${n} ${formatVal(v)}\n`
    }
  } else {
    out += "-\n"
  }

  // =====================================================
  // PESAN 1 → LIST
  // =====================================================

  await xwyrken.sendMessage(from, {
    text: out.trim()
  })

  // =====================================================
  // HITUNG BAL
  // =====================================================

  const lines = out.trim().split('\n')

  let kategori1 = ""
  let kategori2 = ""
  let angka1 = []
  let angka2 = []
  let kategoriSekarang = null

  for (let line of lines) {
    line = line.trim()

    const kategoriMatch = line.match(/^(.+?)\s*:\s*$/)

    if (kategoriMatch) {
      const namaKategori = kategoriMatch[1].trim()

      if (!kategori1) {
        kategori1 = namaKategori
        kategoriSekarang = "k1"
      } else if (!kategori2) {
        kategori2 = namaKategori
        kategoriSekarang = "k2"
      }

      continue
    }

    if (kategoriSekarang) {
      const matchAngka = line.match(/\d+/g)

      if (matchAngka) {
        const angka = matchAngka.map(v => parseInt(v))

        if (kategoriSekarang === "k1") {
          angka1.push(...angka)
        }

        if (kategoriSekarang === "k2") {
          angka2.push(...angka)
        }
      }
    }
  }

  const total1 = angka1.reduce((a, b) => a + b, 0)
  const total2 = angka2.reduce((a, b) => a + b, 0)

  const isImbang = total1 === total2
  const selisih = Math.abs(total1 - total2)

  // =====================================================
  // EMOJI
  // =====================================================

  const emojiKategori = [
    "🏀",
    "🎀",
    "⚽",
    "⭐",
    "🎲",
    "💥",
    "⚡",
    "☘️"
  ]

  const emojiPakai =
    emojiKategori[Math.floor(Math.random() * emojiKategori.length)]

  // =====================================================
  // PESAN 2 → OUTPUT BAL
  // =====================================================

  let outputBal =
    `${emojiPakai} *${kategori1}* : [ ${angka1.join(", ")} ] : *${total1}*\n\n`

  outputBal +=
    `${emojiPakai} *${kategori2}* : [ ${angka2.join(", ")} ] : *${total2}*\n\n`

  if (isImbang) {

    outputBal +=
      `✅ *${kategori1}* DAN *${kategori2}* SEIMBANG`

  } else {

    const rendah =
      total1 < total2 ? kategori1 : kategori2

    const tinggi =
      total1 > total2 ? kategori1 : kategori2

    outputBal +=
      `❌ *${rendah}* - *${selisih}* DARI *${tinggi}*`
  }

  // KIRIM PESAN 2
  await xwyrken.sendMessage(from, {
    text: outputBal
  })

  // =====================================================
  // PESAN 3 → OUTPUT LANJUTAN
  // =====================================================

  if (isImbang) {

    await xwyrken.sendMessage(from, {
      text:
        `*CEK NAMA + NOMINAL MASING"*`
        + `\n*DRAMA UDAH ROLL HANGUS‼️*`
    })

  } else {

    const rendah =
      total1 < total2 ? kategori1 : kategori2

    const suffixText = [
      "GASAKK CUAN",
      "DIKIT LAGI",
      "SIKAT BOS",
      "CUAN BANGET",
      "SLOT CUAN",
      "INFO ALL",
      "CUAN PARAH",
      "SUNG ROLL"
    ]

    const randomSuffix =
      suffixText[Math.floor(Math.random() * suffixText.length)]

    await xwyrken.sendMessage(from, {
      text:
        `*${rendah.toUpperCase()} -${selisih} ${randomSuffix}*`
    })
  }
}
break           
 case 'resetlist': {
  if (!isPremium) {
    await xwyrken.sendMessage(m.chat, { react:{ text:"❌", key:m.key }})
    return
  }
  if (!isGroup) return

  const fs = require("fs")
  const listFile = "./all/database/kblist.json"

  const kbData = fs.existsSync(listFile)
    ? JSON.parse(fs.readFileSync(listFile))
    : {}

  delete kbData[sender]

  fs.writeFileSync(listFile, JSON.stringify(kbData, null, 2))

  await xwyrken.sendMessage(m.chat, { react:{ text:"🗑️", key:m.key }})
}
break 
 case 'hapuslist': {
  // 🔒 CEK PREMIUM
  if (!isPremium) {
    await xwyrken.sendMessage(m.chat, { react:{ text:"❌", key:m.key }})
    return
  }

  if (!isGroup) return

  const fs = require("fs")
  const listFile = "./all/database/kblist.json"

  const kbData = fs.existsSync(listFile)
    ? JSON.parse(fs.readFileSync(listFile))
    : {}

  const id = sender
  const data = kbData[id]

  if (!data || (
    !Object.keys(data.B || {}).length &&
    !Object.keys(data.K || {}).length
  )) {
    return reply("⚠️ List KB masih kosong.")
  }

  const namaRaw = args[0]
  const sisiRaw = args[1] // opsional: B / K

  if (!namaRaw) {
    return reply(
      "Format:\n" +
      ".hapuslist NAMA\n" +
      ".hapuslist NAMA B\n" +
      ".hapuslist NAMA K\n\n" +
      "Contoh:\n" +
      ".hapuslist EKAL\n" +
      ".hapuslist EKAL B"
    )
  }

  const nama = namaRaw.toUpperCase()
  let sisi = null

  if (sisiRaw) {
    const s = sisiRaw.toUpperCase()
    if (s === "B" || s === "BESAR") sisi = "B"
    if (s === "K" || s === "KECIL") sisi = "K"
  }

  let ketemu = false

  // ===== HAPUS SESUAI SISI (JIKA ADA) =====
  if (sisi) {
    if (data[sisi] && data[sisi][nama] !== undefined) {
      delete data[sisi][nama]
      ketemu = true
    }
  }

  // ===== AUTO CARI DI B & K =====
  if (!ketemu) {
    if (data.B && data.B[nama] !== undefined) {
      delete data.B[nama]
      ketemu = true
    }
    if (data.K && data.K[nama] !== undefined) {
      delete data.K[nama]
      ketemu = true
    }
  }

  if (!ketemu) {
    return reply(`❌ Nama *${nama}* tidak ditemukan di list KB.`)
  }

  // ===== SIMPAN =====
  kbData[id] = data
  fs.writeFileSync(listFile, JSON.stringify(kbData, null, 2))

  // ===== REACT BERHASIL =====
  await xwyrken.sendMessage(m.chat, { react:{ text:"✅", key:m.key }})
}
break           
 case 'link':
case 'linkgb': {
  if (!isGroup) return reply('⚠️ KHUSUS GRUP')

  const groupMetadata = await xwyrken.groupMetadata(from)

  const botNumber = xwyrken.user.id.split(':')[0] + '@s.whatsapp.net'
  const botIsAdmin = groupMetadata.participants.some(
    p => p.jid === botNumber && p.admin
  )

  if (!botIsAdmin) {
    return reply('❌ Bot harus menjadi admin grup untuk mengambil link.')
  }

  const code = await xwyrken.groupInviteCode(from)
  const link = `https://chat.whatsapp.com/${code}`

  reply(`*${groupMetadata.subject}*

*Link 🔗 :*
${link}`)
}
break           
case 'aman': {
  if (!isPremium) {
    await xwyrken.sendMessage(from, {
      react: { text: '❌', key: m.key }
    })
    return
  }

  let teks = `*CEK NAMA + NOMINAL MASING²*
KALAU UDAH MAEN BARU PROTES HANGUS
*BEE SMART BUYER‼️*`

  await xwyrken.sendMessage(from, {
    text: teks
  }, {
    quoted: m
  })
}
break

case 'send': {
  if (!isPremium) {
    await xwyrken.sendMessage(from, {
      react: { text: '❌', key: m.key }
    })
    return
  }

  let teks = `*SEND NOPE 1X INFO CIP😍*
PROSES PENCAIRAN 7 MENITAN
CIP KU DULUIN
SEND NOPE KE @${sender.split('@')[0]}`

  await xwyrken.sendMessage(from, {
    text: teks,
    mentions: [sender]
  }, {
    quoted: m
  })
}
break 
case 'lbx':
case 'lkx': {

  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  // ==============================
  // 📁 DATABASE
  // ==============================
  const listDir = './all/database'
  const listFile = './all/database/lbxklist.json'

  // ==============================
  // AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(listDir)) {
    fs.mkdirSync(listDir, {
      recursive: true
    })
  }

  // ==============================
  // AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(listFile)) {
    fs.writeFileSync(
      listFile,
      '{}'
    )
  }

  // ==============================
  // 📖 BACA DATABASE
  // ==============================
  let db

  try {
    db = JSON.parse(
      fs.readFileSync(
        listFile,
        'utf8'
      )
    )
  } catch (e) {
    return reply(
      '❌ Database list tidak valid.'
    )
  }

  // ==============================
  // 👤 PEMILIK LIST
  // ==============================
  const id = sender

  db[id] ??= {
    B: {},
    K: {}
  }

  db[id].B ??= {}
  db[id].K ??= {}

  // ==============================
  // 📝 CEK ARGUMEN
  // ==============================
  if (args.length < 2) {
    return reply(
      `⚠️ Format salah.\n\n` +
      `Contoh:\n` +
      `.lbx YANS 20\n` +
      `.lbx YANS 20LF\n` +
      `.lbx YANS 20 LF\n` +
      `.lbx YANS 20TF\n` +
      `.lbx YANS 20 TF\n` +
      `.lbx YANS 20D\n` +
      `.lbx YANS 20 D\n` +
      `.lbx YANS 20 @TAG\n` +
      `.lkx JONO 15 @TAG`
    )
  }

  // ==============================
  // 🔥 DETEKSI NOMINAL + SUFFIX
  // ==============================

  let jumlah = null
  let jumlahIndex = -1
  let huruf = ''

  const suffixValid = [
    'LF',
    'TF',
    'D'
  ]

  // ==============================
  // 🔎 CARI NOMINAL
  // ==============================

  for (
    let i = 0;
    i < args.length;
    i++
  ) {

    const value =
      String(args[i])
        .trim()
        .toUpperCase()

    // ==========================
    // FORMAT GABUNG
    // 20LF
    // 20TF
    // 20D
    // ==========================

    const gabung =
      value.match(
        /^(\d+)(LF|TF|D)$/
      )

    if (gabung) {

      jumlah =
        parseInt(
          gabung[1]
        )

      huruf =
        gabung[2]

      jumlahIndex = i

      break
    }

    // ==========================
    // FORMAT NORMAL
    // 20
    // ==========================

    if (/^\d+$/.test(value)) {

      jumlah =
        parseInt(value)

      jumlahIndex = i

      // --------------------------
      // Cek suffix setelah nominal
      // --------------------------

      const next =
        args[i + 1]
          ? String(args[i + 1])
              .trim()
              .toUpperCase()
          : ''

      if (
        suffixValid.includes(next)
      ) {
        huruf = next
      }

      break
    }
  }

  // ==============================
  // ❌ JUMLAH TIDAK VALID
  // ==============================

  if (
    jumlah === null ||
    isNaN(jumlah) ||
    jumlah <= 0
  ) {
    return reply(
      `⚠️ Jumlah harus berupa angka.\n\n` +
      `Contoh:\n` +
      `.lbx YANS 30\n` +
      `.lbx YANS 30LF\n` +
      `.lbx YANS 30 LF\n` +
      `.lbx YANS 30TF\n` +
      `.lbx YANS 30 TF\n` +
      `.lbx YANS 30D\n` +
      `.lbx YANS 30 D`
    )
  }

  // ==============================
  // 📝 AMBIL NAMA
  // ==============================

  const inputNama =
    args
      .slice(
        0,
        jumlahIndex
      )
      .join(' ')
      .trim()

  if (!inputNama) {
    return reply(
      `⚠️ Nama pemain belum diisi.\n\n` +
      `Contoh:\n` +
      `.lbx CUKI PELER AJG HAMA 40`
    )
  }

  const nama =
    inputNama
      .replace(/^@/, '')
      .toUpperCase()

  // ==============================
  // 🎯 CARI JID PEMAIN
  // ==============================

  let playerJid = null

  // ------------------------------
  // MENTION
  // ------------------------------

  const mentionedJid =
    m.message?.extendedTextMessage?.contextInfo?.mentionedJid ||
    m.message?.contextInfo?.mentionedJid ||
    []

  if (
    mentionedJid.length
  ) {
    playerJid =
      mentionedJid[0]
  }

  // ------------------------------
  // REPLY
  // ------------------------------

  if (!playerJid) {

    const contextInfo =
      m.message?.extendedTextMessage?.contextInfo ||
      m.message?.imageMessage?.contextInfo ||
      m.message?.videoMessage?.contextInfo

    if (
      contextInfo?.participant
    ) {
      playerJid =
        contextInfo.participant
    }
  }

  // ==============================
  // ❌ TIDAK ADA JID
  // ==============================

  if (!playerJid) {
    return reply(
      `⚠️ Tag atau reply pemain terlebih dahulu.\n\n` +
      `Contoh:\n` +
      `.lbx JANCOK 20 @TAG\n` +
      `.lbx JANCOK 20 TF @TAG\n` +
      `.lbx JANCOK 20 D @TAG`
    )
  }

  // ==============================
  // 🎯 TENTUKAN SISI
  // ==============================

  const sisi =
    command === 'lbx'
      ? 'B'
      : 'K'

  // ==============================
  // ➕ SIMPAN DATA
  // ==============================

  if (
    db[id][sisi][nama] &&
    typeof db[id][sisi][nama] === 'object'
  ) {

    db[id][sisi][nama].jumlah =
      Number(
        db[id][sisi][nama].jumlah || 0
      ) + jumlah

    db[id][sisi][nama].jid =
      playerJid

    db[id][sisi][nama].huruf =
      huruf

  } else {

    db[id][sisi][nama] = {
      jumlah: jumlah,
      jid: playerJid,
      huruf: huruf
    }
  }

  // ==============================
  // 💾 SIMPAN DATABASE
  // ==============================

  fs.writeFileSync(
    listFile,
    JSON.stringify(
      db,
      null,
      2
    )
  )

  // ==============================
  // 📋 FORMAT LIST
  // BESAR → KECIL
  // ==============================

  const formatList = (
    data
  ) => {

    const entries =
      Object.entries(data)

    if (
      !entries.length
    ) {
      return ''
    }

    return entries

      // Ambil data
      .map(
        ([name, item]) => {

          const value =
            typeof item === 'object'
              ? Number(
                  item?.jumlah || 0
                )
              : Number(
                  item || 0
                )

          const itemHuruf =
            typeof item === 'object'
              ? String(
                  item?.huruf || ''
                ).toUpperCase()
              : ''

          return {
            name,
            value,
            huruf: itemHuruf
          }
        }
      )

      // Nominal terbesar di atas
      .sort(
        (a, b) =>
          b.value - a.value
      )

      // Tampilkan
      .map(
        item =>
          `${item.name} ${item.value}${item.huruf ? ` ${item.huruf}` : ''}`
      )

      .join('\n')
  }

  // ==============================
  // 📋 LIST KECIL
  // ==============================

  const listKecil =
    formatList(
      db[id].K
    )

  // ==============================
  // 📋 LIST BESAR
  // ==============================

  const listBesar =
    formatList(
      db[id].B
    )

  // ==============================
  // 📤 OUTPUT
  // ==============================

  let output =
    `KECIL :\n`

  if (listKecil) {
    output +=
      `${listKecil}\n`
  }

  output +=
    `\nBESAR :\n`

  if (listBesar) {
    output +=
      listBesar
  }

  // ==============================
  // 📩 KIRIM
  // ==============================

  await reply(output)
}
break
case 'pindah':
case 'ubah':
case 'delete': {

  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  const listDir =
    './all/database'

  const listFile =
    './all/database/lbxklist.json'

  // ==============================
  // 📁 AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(listDir)) {
    fs.mkdirSync(listDir, {
      recursive: true
    })
  }

  // ==============================
  // 📁 AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(listFile)) {
    fs.writeFileSync(
      listFile,
      '{}'
    )
  }

  // ==============================
  // 📖 BACA DATABASE
  // ==============================
  let db

  try {
    db = JSON.parse(
      fs.readFileSync(
        listFile,
        'utf8'
      )
    )
  } catch (e) {
    return reply(
      '❌ Database list tidak valid.'
    )
  }

  // ==============================
  // 👤 USER
  // ==============================
  const id = sender

  db[id] ??= {
    B: {},
    K: {}
  }

  db[id].B ??= {}
  db[id].K ??= {}

  // ==============================
  // 📋 FORMAT LIST
  // ==============================
  const formatList = (data) => {

    return Object.entries(data)
      .map(([name, item]) => {

        const value =
          typeof item === 'object'
            ? Number(item?.jumlah || 0)
            : Number(item || 0)

        const huruf =
          typeof item === 'object'
            ? String(item?.huruf || '').toUpperCase()
            : ''

        return {
          name,
          value,
          huruf
        }
      })
      .sort((a, b) => b.value - a.value)
      .map(item =>
        `${item.name} ${item.value}${item.huruf ? ` ${item.huruf}` : ''}`
      )
      .join('\n')
  }

  // ==============================
  // 📤 KIRIM LIST TERBARU
  // ==============================
  const kirimList = async () => {

    const listKecil =
      formatList(db[id].K)

    const listBesar =
      formatList(db[id].B)

    let output =
      `KECIL :\n`

    if (listKecil) {
      output += `${listKecil}\n`
    }

    output += `\nBESAR :\n`

    if (listBesar) {
      output += listBesar
    }

    return reply(output)
  }

  // ==================================================
  // 🔄 PINDAH
  // ==================================================
  if (command === 'pindah') {

    const formatPindah =
      `⚠️ *FORMAT SALAH*\n\n` +
      `Format:\n` +
      `.pindah <NICK> <KE>\n\n` +
      `Contoh:\n` +
      `.pindah YANS B\n` +
      `.pindah YANS K\n` +
      `.pindah CUKI PELER B\n\n` +
      `B = BESAR\n` +
      `K = KECIL`

    if (args.length < 2) {
      return reply(formatPindah)
    }

    const upperArgs =
      args.map(x =>
        String(x).toUpperCase()
      )

    const targetIndex =
      upperArgs.findIndex(
        x =>
          x === 'B' ||
          x === 'K'
      )

    if (targetIndex === -1) {
      return reply(formatPindah)
    }

    const nama =
      args
        .slice(0, targetIndex)
        .join(' ')
        .trim()
        .replace(/^@/, '')
        .toUpperCase()

    const tujuan =
      upperArgs[targetIndex]

    const tujuanSisi =
      tujuan === 'B'
        ? 'B'
        : 'K'

    if (!nama) {
      return reply(formatPindah)
    }

    // ==============================
    // 🔎 CARI NAMA
    // ==============================
    let asalSisi = null

    if (
      db[id].B[nama] !== undefined
    ) {
      asalSisi = 'B'
    }

    if (
      db[id].K[nama] !== undefined
    ) {

      if (asalSisi) {
        return reply(
          `⚠️ *${nama}* terdapat di KECIL dan BESAR.`
        )
      }

      asalSisi = 'K'
    }

    if (!asalSisi) {
      return reply(
        `❌ *${nama}* tidak ditemukan di list.\n\n` +
        formatPindah
      )
    }

    if (
      asalSisi === tujuanSisi
    ) {
      return reply(
        `⚠️ *${nama}* sudah berada di ${
          tujuanSisi === 'B'
            ? 'BESAR'
            : 'KECIL'
        }.`
      )
    }

    // ==============================
    // 📦 AMBIL DATA
    // ==============================
    let item =
      db[id][asalSisi][nama]

    if (
      typeof item !== 'object'
    ) {
      item = {
        jumlah: Number(item || 0),
        jid: null,
        huruf: ''
      }
    }

    // ==============================
    // 🔄 PINDAHKAN
    // ==============================
    db[id][tujuanSisi][nama] =
      item

    delete db[id][asalSisi][nama]

    // ==============================
    // 💾 SIMPAN
    // ==============================
    fs.writeFileSync(
      listFile,
      JSON.stringify(
        db,
        null,
        2
      )
    )

    return kirimList()
  }

  // ==================================================
  // ✏️ UBAH
  // ==================================================
  if (command === 'ubah') {

    const formatUbah =
      `⚠️ *FORMAT SALAH*\n\n` +
      `Format:\n` +
      `.ubah <NICK> <NOMINAL>\n` +
      `.ubah <NICK> <NOMINAL> <FORMAT>\n\n` +
      `Contoh:\n` +
      `.ubah YANS 30\n` +
      `.ubah YANS 30 LF\n` +
      `.ubah YANS 30 TF\n` +
      `.ubah YANS 30 D\n\n` +
      `Bisa juga:\n` +
      `.ubah YANS 30LF\n` +
      `.ubah YANS 30TF\n` +
      `.ubah YANS 30D\n\n` +
      `FORMAT = LF / TF / D\n` +
      `Tanpa FORMAT = hapus suffix`

    if (args.length < 2) {
      return reply(formatUbah)
    }

    // ==============================
    // 🔎 CARI NOMINAL
    // ==============================
    let nominal = null
    let nominalIndex = -1
    let huruf = ''

    const suffixValid = [
      'LF',
      'TF',
      'D'
    ]

    for (
      let i = 0;
      i < args.length;
      i++
    ) {

      const value =
        String(args[i])
          .trim()
          .toUpperCase()

      // 30LF / 30TF / 30D
      const gabung =
        value.match(
          /^(\d+)(LF|TF|D)$/
        )

      if (gabung) {

        nominal =
          parseInt(gabung[1])

        huruf =
          gabung[2]

        nominalIndex = i

        break
      }

      // 30
      if (/^\d+$/.test(value)) {

        nominal =
          parseInt(value)

        nominalIndex = i

        const next =
          args[i + 1]
            ? String(args[i + 1])
                .trim()
                .toUpperCase()
            : ''

        if (
          suffixValid.includes(next)
        ) {
          huruf = next
        }

        break
      }
    }

    // ==============================
    // ❌ NOMINAL SALAH
    // ==============================
    if (
      nominal === null ||
      isNaN(nominal) ||
      nominal <= 0
    ) {
      return reply(formatUbah)
    }

    // ==============================
    // 📝 AMBIL NAMA
    // ==============================
    const nama =
      args
        .slice(0, nominalIndex)
        .join(' ')
        .trim()
        .replace(/^@/, '')
        .toUpperCase()

    if (!nama) {
      return reply(formatUbah)
    }

    // ==============================
    // 🔎 CARI PEMAIN
    // ==============================
    let sisi = null

    if (
      db[id].B[nama] !== undefined
    ) {
      sisi = 'B'
    }

    if (
      db[id].K[nama] !== undefined
    ) {

      if (sisi) {
        return reply(
          `⚠️ *${nama}* terdapat di KECIL dan BESAR.\n\n` +
          formatUbah
        )
      }

      sisi = 'K'
    }

    if (!sisi) {
      return reply(
        `❌ *${nama}* tidak ditemukan di list.\n\n` +
        formatUbah
      )
    }

    // ==============================
    // ✏️ UBAH DATA
    // ==============================
    if (
      typeof db[id][sisi][nama] === 'object'
    ) {

      db[id][sisi][nama].jumlah =
        nominal

      db[id][sisi][nama].huruf =
        huruf

    } else {

      db[id][sisi][nama] = {
        jumlah: nominal,
        jid: null,
        huruf: huruf
      }
    }

    // ==============================
    // 💾 SIMPAN
    // ==============================
    fs.writeFileSync(
      listFile,
      JSON.stringify(
        db,
        null,
        2
      )
    )

    return kirimList()
  }

  // ==================================================
  // 🗑️ DELETE
  // ==================================================
  if (command === 'delete') {

    const formatDelete =
      `⚠️ *FORMAT SALAH*\n\n` +
      `Format:\n` +
      `.delete <NICK>\n\n` +
      `Contoh:\n` +
      `.delete YANS\n` +
      `.delete CUKI PELER`

    if (!args.length) {
      return reply(formatDelete)
    }

    // ==============================
    // 📝 AMBIL NAMA
    // ==============================
    const nama =
      args
        .join(' ')
        .trim()
        .replace(/^@/, '')
        .toUpperCase()

    if (!nama) {
      return reply(formatDelete)
    }

    // ==============================
    // 🔎 CARI NAMA
    // ==============================
    let sisi = null

    if (
      db[id].B[nama] !== undefined
    ) {
      sisi = 'B'
    }

    if (
      db[id].K[nama] !== undefined
    ) {

      if (sisi) {
        return reply(
          `⚠️ *${nama}* terdapat di KECIL dan BESAR.`
        )
      }

      sisi = 'K'
    }

    if (!sisi) {
      return reply(
        `❌ *${nama}* tidak ditemukan di list.\n\n` +
        formatDelete
      )
    }

    // ==============================
    // 🗑️ HAPUS
    // ==============================
    delete db[id][sisi][nama]

    // ==============================
    // 💾 SIMPAN
    // ==============================
    fs.writeFileSync(
      listFile,
      JSON.stringify(
        db,
        null,
        2
      )
    )

    return kirimList()
  }
}
break
case 'rb':
case 'rk': {

    // ==============================
    // 🔒 PREMIUM ONLY
    // ==============================
    if (!isPremium) {
        return xwyrken.sendMessage(m.chat, {
            react: {
                text: '❌',
                key: m.key
            }
        })
    }

    // ==============================
    // 👥 GROUP ONLY
    // ==============================
    if (!isGroup) return

    const fs = require('fs')

    // ==============================
    // 📁 DATABASE
    // ==============================
    const listFile =
        './all/database/lbxklist.json'

    if (!fs.existsSync(listFile)) {
        return reply(
            '❌ Belum ada list yang tersimpan.'
        )
    }

    // ==============================
    // 📖 BACA DATABASE
    // ==============================
    let db

    try {
        db = JSON.parse(
            fs.readFileSync(
                listFile,
                'utf8'
            )
        )
    } catch (e) {
        return reply(
            '❌ Database list tidak valid.'
        )
    }

    // ==============================
    // 👤 ID USER
    // ==============================
    const id = sender

    // ==============================
    // 🗂️ PASTIKAN DATA ADA
    // ==============================
    db[id] ??= {
        B: {},
        K: {}
    }

    db[id].B ??= {}
    db[id].K ??= {}

    // ==============================
    // RB = BESAR
    // RK = KECIL
    // ==============================
    const sisi =
        command === 'rb'
            ? 'B'
            : 'K'

    const namaSisi =
        sisi === 'B'
            ? 'BESAR'
            : 'KECIL'

    // ==============================
    // 📋 AMBIL LIST
    // ==============================
    const dataList =
        db[id][sisi] || {}

    const entries =
        Object.entries(dataList)

    if (!entries.length) {
        return reply(
            `❌ List ${namaSisi} masih kosong.`
        )
    }

    // ==============================
    // 💰 RUMUS FEE
    // ==============================
    const getFee = (nominal) => {
        return Math.floor(
            nominal / 10
        ) + 1
    }

    // ==============================
    // 👤 USER YANG MENGGUNAKAN FITUR
    // ==============================
    const userJid = sender

    let hasil =
        `*WIN ${namaSisi}*\n` +
        `NOTE: ALL SEND NOPE KE @${userJid.split('@')[0]} YG MENGGUNAKAN FITUR\n` +
        `JANGAN KE PM GW , GW BOT REKAP\n\n`

    // ==============================
    // 👥 MENTIONS
    // ==============================
    const mentions = []

    // Mention user yang menjalankan RB/RK
    mentions.push(userJid)

    // ==============================
    // 👥 DATA PEMAIN
    // ==============================
    for (
        const [nama, item]
        of entries
    ) {

        // ==============================
        // 💰 NOMINAL
        // ==============================
        const nominal =
            typeof item === 'object'
                ? Number(
                    item?.jumlah || 0
                )
                : Number(item || 0)

        if (
            !nominal ||
            nominal <= 0
        ) {
            continue
        }

        // ==============================
        // 💰 FEE
        // ==============================
        const fee =
            getFee(nominal)

        // ==============================
        // 🔤 SUFFIX
        // LF / TF / D
        // ==============================
        const huruf =
            typeof item === 'object'
                ? String(
                    item?.huruf || ''
                ).toUpperCase()
                : ''

        // ==============================
        // 💵 HITUNG WIN
        // ==============================
        let hasilWin

        if (huruf === 'LF') {

            // LF
            hasilWin =
                nominal - fee

        } else {

            // NORMAL / TF / D
            hasilWin =
                nominal * 2 - fee
        }

        // ==============================
        // 📝 OUTPUT
        // ==============================
        hasil +=
            `${nama} ${nominal}`

        // ==============================
        // 🔤 SUFFIX
        // ==============================
        if (huruf) {
            hasil += ` ${huruf}`
        }

        // ==============================
        // 💰 WIN
        // ==============================
        hasil +=
            ` // ${hasilWin}`

        // ==============================
        // 👤 MENTION PEMAIN
        // ==============================
        const jid =
            typeof item === 'object'
                ? item?.jid
                : null

        if (jid) {

            hasil +=
                ` @${jid.split('@')[0]}`

            if (
                !mentions.includes(jid)
            ) {
                mentions.push(jid)
            }
        }

        hasil += '\n'
    }

    // ==============================
    // 📤 KIRIM REKAP
    // ==============================
    await xwyrken.sendMessage(
        m.chat,
        {
            text: hasil.trim(),
            mentions
        }
    )
}
break 
case 'cllist': {
  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  // ==============================
  // 📁 DATABASE
  // ==============================
  const listDir = './all/database'
  const listFile = './all/database/lbxklist.json'

  // ==============================
  // AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(listDir)) {
    fs.mkdirSync(listDir, {
      recursive: true
    })
  }

  // ==============================
  // AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(listFile)) {
    fs.writeFileSync(
      listFile,
      '{}'
    )

    return reply(
      '✅ Semua list sudah di-reset.'
    )
  }

  // ==============================
  // RESET SEMUA DATA
  // ==============================
  try {
    fs.writeFileSync(
      listFile,
      '{}'
    )
  } catch (e) {
    return reply(
      '❌ Gagal mereset database list.'
    )
  }

  // ==============================
  // HASIL
  // ==============================
  return reply(
    `✅ *SEMUA LIST BERHASIL DI-RESET*\n\n` +
    `KECIL :\n\n` +
    `BESAR :`
  )
}
break 
case 'bikinlw': {

  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  const lwDir =
    './all/database'

  const lwFile =
    './all/database/lastwin.json'

  // ==============================
  // 📁 AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(lwDir)) {
    fs.mkdirSync(lwDir, {
      recursive: true
    })
  }

  // ==============================
  // 📁 AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(lwFile)) {
    fs.writeFileSync(
      lwFile,
      JSON.stringify({
        infoAdmin: '',
        tanggal: {}
      }, null, 2)
    )
  }

  // ==============================
  // 📖 BACA DATABASE
  // ==============================
  let db

  try {
    db = JSON.parse(
      fs.readFileSync(
        lwFile,
        'utf8'
      )
    )
  } catch (e) {
    db = {
      infoAdmin: '',
      tanggal: {}
    }
  }

  // ==============================
  // 🛡️ VALIDASI DATABASE
  // ==============================
  if (
    !db ||
    typeof db !== 'object'
  ) {
    db = {
      infoAdmin: '',
      tanggal: {}
    }
  }

  if (
    !db.tanggal ||
    typeof db.tanggal !== 'object'
  ) {
    db.tanggal = {}
  }

  // ==============================
  // 📝 AMBIL INFO ADMIN
  // ==============================
  let teks = ''

  if (typeof body === 'string') {
    teks = body
      .replace(/^\.(bikinlw)\s*/i, '')
      .trim()
  }

  if (
    !teks &&
    Array.isArray(args)
  ) {
    teks =
      args
        .join(' ')
        .trim()
  }

  // ==============================
  // ❌ FORMAT SALAH
  // ==============================
  if (!teks) {
    return reply(
      `⚠️ *FORMAT SALAH*\n\n` +
      `Gunakan:\n\n` +
      `.bikinlw <INFO ADMIN>\n\n` +
      `Contoh:\n` +
      `.bikinlw ADMIN YANS\n` +
      `IPHONE 11 - SAFARI - WITA\n` +
      `ROLL SAFARI`
    )
  }

  // ==============================
  // 💾 SIMPAN INFO ADMIN
  // ==============================
  db.infoAdmin = teks

  fs.writeFileSync(
    lwFile,
    JSON.stringify(
      db,
      null,
      2
    )
  )

  // ==============================
  // ✅ BERHASIL
  // ==============================
  return reply(
    `✅ *INFO ADMIN TERSIMPAN!*\n\n` +
    `${teks}`
  )
}
break   
case 'bwin':
case 'kwin': {

  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  const lwDir =
    './all/database'

  const lwFile =
    './all/database/lastwin.json'

  // ==============================
  // 📁 AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(lwDir)) {
    fs.mkdirSync(lwDir, {
      recursive: true
    })
  }

  // ==============================
  // 📁 AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(lwFile)) {
    fs.writeFileSync(
      lwFile,
      JSON.stringify({
        infoAdmin: '',
        tanggal: {}
      }, null, 2)
    )
  }

  // ==============================
  // 📖 BACA DATABASE
  // ==============================
  let db

  try {
    db = JSON.parse(
      fs.readFileSync(
        lwFile,
        'utf8'
      )
    )
  } catch (e) {
    db = {
      infoAdmin: '',
      tanggal: {}
    }
  }

  // ==============================
  // 🛡️ VALIDASI DATABASE
  // ==============================
  if (
    !db ||
    typeof db !== 'object'
  ) {
    db = {
      infoAdmin: '',
      tanggal: {}
    }
  }

  if (
    !db.tanggal ||
    typeof db.tanggal !== 'object'
  ) {
    db.tanggal = {}
  }

  // ==============================
  // ❌ INFO ADMIN BELUM ADA
  // ==============================
  if (!db.infoAdmin) {
    return reply(
      `⚠️ *INFO ADMIN BELUM ADA*\n\n` +
      `Buat dulu:\n\n` +
      `.bikinlw ADMIN YANS\n` +
      `IPHONE 11 - SAFARI - WITA\n` +
      `ROLL SAFARI`
    )
  }

  // ==============================
  // 📅 TANGGAL WIB
  // ==============================
  const sekarang =
    new Date()

  const keyTanggal =
    new Intl.DateTimeFormat(
      'en-CA',
      {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }
    ).format(sekarang)

  // ==============================
  // 📆 NAMA BULAN
  // ==============================
  const namaBulan = [
    'JANUARI',
    'FEBRUARI',
    'MARET',
    'APRIL',
    'MEI',
    'JUNI',
    'JULI',
    'AGUSTUS',
    'SEPTEMBER',
    'OKTOBER',
    'NOVEMBER',
    'DESEMBER'
  ]

  // ==============================
  // 📁 AUTO BUAT TANGGAL
  // ==============================
  if (
    !Array.isArray(
      db.tanggal[keyTanggal]
    )
  ) {
    db.tanggal[keyTanggal] = []
  }

  // ==============================
  // 📝 AMBIL INPUT
  // ==============================
  const teks =
    Array.isArray(args)
      ? args.join(' ').trim()
      : ''

  // ==============================
  // ❌ FORMAT SALAH
  // ==============================
  if (!teks) {
    return reply(
      `⚠️ *FORMAT SALAH*\n\n` +
      `Format WIN:\n` +
      `.bwin 2-1 30-21-22\n` +
      `.kwin 2-0 45-31-22\n\n` +
      `Format BL:\n` +
      `.bwin 41 bl 05\n` +
      `.kwin 31 bl 30`
    )
  }

  // ==============================
  // 🔢 NOMOR GAME
  // ==============================
  const nomorGame =
    db.tanggal[keyTanggal].length + 1

  // ==============================
  // 🔠 SIMBOL B / K
  // ==============================
  const simbol =
    command === 'bwin'
      ? 'B'
      : 'K'

  // ==================================================
  // 🎯 FORMAT BL
  // ==================================================
  const blMatch =
    teks.match(
      /^(\d+)\s+bl\s+(\d+)$/i
    )

  if (blMatch) {

    const nominal =
      blMatch[1]

    const bl =
      blMatch[2]

    db.tanggal[keyTanggal].push({
      game: nomorGame,
      simbol: simbol,
      tipe: 'BL',
      nominal: nominal,
      bl: bl
    })

  } else {

    // ==================================================
    // 🎯 FORMAT WIN
    // ==================================================
    const winMatch =
      teks.match(
        /^(\d+-\d+)\s+([0-9]+(?:-[0-9]+)+)$/i
      )

    if (!winMatch) {
      return reply(
        `⚠️ *FORMAT SALAH*\n\n` +
        `Format WIN:\n` +
        `.bwin 2-1 30-21-22\n` +
        `.kwin 2-0 45-31-22\n\n` +
        `Format BL:\n` +
        `.bwin 41 bl 05\n` +
        `.kwin 31 bl 30`
      )
    }

    const skor =
      winMatch[1]

    const hasil =
      winMatch[2]

    db.tanggal[keyTanggal].push({
      game: nomorGame,
      simbol: simbol,
      tipe: 'WIN',
      skor: skor,
      hasil: hasil
    })
  }

  // ==============================
  // 💾 SIMPAN DATABASE
  // ==============================
  fs.writeFileSync(
    lwFile,
    JSON.stringify(
      db,
      null,
      2
    )
  )

  // ==============================
  // 📤 BUAT OUTPUT
  // ==============================
  let output =
    `${db.infoAdmin}\n\n`

  // ==============================
  // 📅 URUTKAN TANGGAL
  // ==============================
  const tanggalKeys =
    Object.keys(
      db.tanggal
    ).sort()

  // ==============================
  // 🔁 LOOP SEMUA TANGGAL
  // ==============================
  for (
    const key of tanggalKeys
  ) {

    const games =
      db.tanggal[key]

    if (
      !Array.isArray(games) ||
      !games.length
    ) {
      continue
    }

    const [
      tahun,
      bulan,
      hari
    ] =
      key.split('-')

    output +=
      `*LW ${parseInt(hari)} ${namaBulan[parseInt(bulan) - 1]} ${tahun}*\n`

    // ==============================
    // 🔢 URUTKAN GAME
    // ==============================
    const gamesUrut =
      [...games].sort(
        (a, b) =>
          Number(a.game) -
          Number(b.game)
      )

    // ==============================
    // 🎮 OUTPUT GAME
    // ==============================
    for (
      const item of gamesUrut
    ) {

      if (
        item.tipe === 'WIN'
      ) {
        output +=
          `GAME ${item.game} : ${item.simbol} ${item.skor} [${item.hasil}]\n`
      }

      if (
        item.tipe === 'BL'
      ) {
        output +=
          `GAME ${item.game} : ${item.simbol} ${item.nominal} [BL ${item.bl}]\n`
      }
    }

    output += '\n'
  }

  // ==============================
  // 📤 KIRIM HASIL
  // ==============================
  return reply(
    output.trim()
  )
}
break
case 'resetall': {

  // ==============================
  // 🔒 PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: {
        text: '❌',
        key: m.key
      }
    })
  }

  // ==============================
  // 👥 GROUP ONLY
  // ==============================
  if (!isGroup) return

  const fs = require('fs')

  const lwDir =
    './all/database'

  const lwFile =
    './all/database/lastwin.json'

  // ==============================
  // 📁 AUTO BUAT FOLDER
  // ==============================
  if (!fs.existsSync(lwDir)) {
    fs.mkdirSync(lwDir, {
      recursive: true
    })
  }

  // ==============================
  // 📁 AUTO BUAT FILE
  // ==============================
  if (!fs.existsSync(lwFile)) {
    fs.writeFileSync(
      lwFile,
      JSON.stringify({
        infoAdmin: '',
        tanggal: {}
      }, null, 2)
    )
  }

  // ==============================
  // 🗑️ RESET DATABASE
  // ==============================
  const dataKosong = {
    infoAdmin: '',
    tanggal: {}
  }

  fs.writeFileSync(
    lwFile,
    JSON.stringify(
      dataKosong,
      null,
      2
    )
  )

  // ==============================
  // ✅ BERHASIL
  // ==============================
  return reply(
    `✅ *LAST WIN BERHASIL DIRESET!*\n\n` +
    `Semua data telah dihapus :\n` +
    `→ Info Admin\n` +
    `→ Semua Game\n` +
    `→ Semua Tanggal\n\n` +
    `Database siap digunakan kembali.`
  )
}
break        
case 'ping': {

  const start = Date.now()

  // kirim pesan awal
  const sent = await xwyrken.sendMessage(m.chat, {
    text: '⏳ 𝑴𝒆𝒏𝒈𝒆𝒄𝒆𝒌 𝑺𝒆𝒓𝒗𝒆𝒓….'
  }, { quoted: m })

  // hitung respon REAL (WA latency)
  const ping = Date.now() - start

  // runtime (MENIT & DETIK)
  const runtime = process.uptime()
  const menit = Math.floor(runtime / 60)
  const detik = Math.floor(runtime % 60)

  const teks = `*🧚 On kak*
🤖 Bot *ON*
⏱️ Run *${menit}m ${detik}d*
📡 Respon *${ping}ms*`

  // edit pesan (tanpa delay)
  await xwyrken.sendMessage(m.chat, {
    text: teks,
    edit: sent.key
  })

  break
}                       
case 'owner1': {
  const vcard = `
BEGIN:VCARD
VERSION:3.0
N:;YANS;;;
FN:YANS
ORG:YANS DEVELOPER
TITLE:VIP YANS
TEL;type=CELL;type=VOICE;waid=6281977476095:6281977476095
END:VCARD
`

  await xwyrken.sendMessage(from, {
    contacts: {
      displayName: 'YANS BOTZ',
      contacts: [{ vcard }]
    },
    contextInfo: {
      externalAdReply: {
        title: 'DEV YANS',
        body: 'DEVELOPER & OWNER',
        mediaType: 1,
        showAdAttribution: false,
        renderLargerThumbnail: true
      }
    }
  }, { quoted: m })

  break
}
break 
case 'owner': {
  const ownerText = `*𝐎𝐖𝐍𝐄𝐑 𝐘𝐀𝐍𝐒*

👤 YANS
🏷️ DEVELOPER & OWNER
📱 087890308091

𝐁𝐞𝐥𝐢 𝐬𝐜 𝐛𝐨𝐭 𝐜𝐡𝐚𝐭 𝐨𝐰𝐧𝐞𝐫 (𝐘𝐚𝐧𝐬)`

  await xwyrken.sendMessage(from, {
    text: ownerText
  }, { quoted: m })

  break
}
 case 'menu1': {
  if (!isPremium) return reply('`❌ *Kamu bukan user premium*\n> *Ketik .sewa untuk sewa*\n*Format :* .sewa <HARI>d\n*Contoh :* .sewa 1d')

  const menuText = `˗ˏˋ *Developer Yanss* ˎˊ˗
*WhatsApp* : 081977476095
*Telegram* : t.me/yanspinky

*Last Update on 30 September 2026*`

  await xwyrken.sendMessage(m.chat, {
    image: { url: 'https://i.ibb.co.com/zjyz1NP/1-EBE68-E1-AAB5-4-CB6-B6-B3-B5-D9-A7-EC283-E.png' },
    caption: menuText
  }, { quoted: m })

  break
}           
case 'menu': {
  if (!isPremium) return reply('`❌ *Kamu bukan user premium*\n> *Ketik .sewa untuk sewa*\n*Format :* .sewa <HARI>d\n*Contoh :* .sewa 1d')

  const menuText =`*Fitur Bot By Yanss*
_Last Update 1 October 2026_

*★ 𝐇𝐎𝐌𝐄 𝐌𝐄𝐍𝐔 ★*
.owner - *Pemilik bot*
.exp - *Cek premium*
.ping - *Cek run bot*
.sewa - *Info sewa bot*

*★ 𝐅𝐈𝐓𝐔𝐑 𝐌𝐄𝐍𝐔 ★*
.wk .wb - *KB 2+*
.wpk .wpb - *KB Perakan*
.wganjil .wgenap - *Ganjil Genap*
.wkanan .wkiri - *Kanan Kiri*
.slw - *Salin lw orang*
.geseran - *Memulai sesi geseran*
.stopgeseran - *Hentikan geseran*
.r - *Rekap selisih*
.depo - *Depo saldo*
.ss - *Depo geseran (Reaply list)*
.geser - *Geser saldo*
.reset - *Hapus info + lw + saldo*
.back - *Batalkan lw jika salah*
.edit - *Edit saldo*
.hapus - *Hapus nama & saldo*
.profit - *Cek all fee*
.setlw - *Set info admin*
.lb / .lk - *List otomatis*
.list - *Menampilkan list*
.hapuslist - *Hapus nama*
.resetlist - *Membersihkan list*

*★ 𝐆𝐑𝐔𝐏 𝐌𝐄𝐍𝐔 ★*
.open - *Membuka grup*
.close - *Menutup grup*
.vote - *Membuat vote di gb*
.pp - *Menampilkan profil grup*
.setpp - *Set profil grup*
.del - *Menghapus pesan*
.admin .und - *Admin/und*
.antilink1 - *Hapus link member*
.antilink2 - *Hapus semua link*
.antilinkoff - *Matikan antilink*

ℹ️ *KETIK* .help *UNTUK PENJELASAN*

*Developer Yans*
*WhatsApp* : 081977476095
*Telegram* : t.me/yanspinky`

  reply(menuText)
  break
}

break
case 'menu2': {
  if (!isPremium) return reply('`❌ *Kamu bukan user premium*\n> *Ketik .sewa untuk sewa*\n*Format :* .sewa <HARI>d\n*Contoh :* .sewa 1d')

  const menuText =`*BOT MPL/M1 BY YANS*

.lbx .lkx - List B/K
.cllist - Membersihkan data list & win
.rb .rk - Rekap win B/K
.ubah - Edit nominal di list
.pindah - Memindahkan nick di list
.delete - Hapus nick di list
.bikinlw - Membuat info admin
.bwin .kwin - Bikin last win
.resetall - Reset data last win

*Developer Yans*
*WhatsApp* : 081977476095
*Telegram* : t.me/yanspinky`

  reply(menuText)
  break
}

break
case 'help': {
  // ==============================
  // CEK PREMIUM
  // ==============================
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: { text: '❌', key: m.key }
    })
  }

  const cmd = (args[0] || '').toLowerCase()
  let text = '*𝐇𝐞𝐥𝐩 𝐌𝐞𝐧𝐮 𝐁𝐨𝐭 𝐘𝐚𝐧𝐬*\n'

  if (!cmd) {
    text += `
📣 Penjelasan cara menggunakan bot
*Ketik :*
.help lb
.help lk
.help list
.help resetlist
.help hapuslist
.help geseran
.help stopgeseran
.help ss
.help slw

⁉️ *Jika masih tidak paham,chat owner*
`
  }

  // ==============================
  // HELP LB
  // ==============================
  else if (cmd === 'lb') {
    text = `
*LB — LIST BESAR*

Menambahkan nama ke LIST BESAR.

Cara pakai:
.lb NAMA JUMLAH

Contoh:
.lb YANS 20
.lb FLY 50

Bisa reply pesan yang berisi angka.

Reply:
B 13 yans list

Lalu:
.lb FLY

Hasil:
FLY 13
`
  }

  // ==============================
  // HELP LK
  // ==============================
  else if (cmd === 'lk') {
    text = `
*LK — LIST KECIL*

Menambahkan nama ke LIST KECIL.

Cara pakai:
.lk NAMA JUMLAH

Contoh:
.lk YANS 20
.lk FLY 50

Bisa reply pesan yang berisi angka.

Reply:
K 13 yans list

Lalu:
.lk FLY

Hasil:
FLY 13
`
  }

  // ==============================
  // HELP LIST
  // ==============================
  else if (cmd === 'list') {
    text = `
*LIST — LIHAT LIST*

Menampilkan:

• BESAR
• KECIL

Cara pakai:
.list

Contoh:

BESAR :
YANS 20
FLY 13

KECIL :
ABC 30
CUKI 20
`
  }

  // ==============================
  // HELP RESETLIST
  // ==============================
  else if (cmd === 'resetlist') {
    text = `
*RESETLIST — RESET LIST*

Menghapus seluruh data LIST
BESAR dan KECIL.

Cara pakai:
.resetlist

Setelah reset:

BESAR :
-

KECIL :
-
`
  }

  // ==============================
  // HELP HAPUSLIST
  // ==============================
  else if (cmd === 'hapuslist') {
    text = `
*HAPUSLIST — HAPUS NAMA*

Menghapus nama tertentu dari LIST.

Cara pakai:
.hapuslist NAMA

Contoh:
.hapuslist YANS
`
  }

  // ==============================
  // HELP GESERAN
  // ==============================
  else if (cmd === 'geseran') {
    text = `
*GESERAN — MULAI GESERAN*

Memulai sesi geseran di grup.

Cara pakai:
.geseran <JUMLAH ORANG> <NOMINAL>

Contoh:
.geseran 10 2

Artinya:
👥 Target : 10 orang
💸 Nominal : 2

Peserta cukup sebut NICK 1X.

Untuk menghentikan:
.stopgeseran
`
  }

  // ==============================
  // HELP STOP GESERAN
  // ==============================
  else if (cmd === 'stopgeseran') {
    text = `
*STOPGESERAN — HENTIKAN GESERAN*

Menghentikan sesi geseran
yang sedang berlangsung.

Cara pakai:
.stopgeseran

Yang dapat menghentikan:
• Pembuat sesi geseran 

Bot akan menampilkan daftar
pemain yang sudah masuk.
`
  }

  // ==============================
  // HELP SS / COPY
  // ==============================
  else if (cmd === 'ss' || cmd === 'copy') {
    text = `
*SS / COPY — SALIN SALDO*

Menambahkan saldo beberapa pemain
sekaligus berdasarkan daftar yang di-reply.

Cara pakai:

Reply pesan yang berisi:

YANS 10
HZ 20
KOMONG 10

Lalu ketik:
.ss

Atau:
.copy

Hasil:

𐙚︎ YANS +10
𐙚︎ HZ +20
𐙚︎ KOMONG +10

👥 Total Pemain : 3
💰 Total Depo : 40

⚠️ Format:
NAMA NOMINAL

Contoh:
YANS 50
FLY 20
RYNS 100
`
  }

  // ==============================
  // HELP SLW / SALINLW / HELSLW
  // ==============================
  else if (cmd === 'slw' || cmd === 'salinlw' || cmd === 'helslw') {
    text = `
*SLW — SALIN LW*

Menyalin LW pemain lain ke akun kamu.

Data yang disalin:
→ Header LW
→ History Game
→ Saldo
→ Data LF

Cara pakai:

1️⃣ Ketik:
.reset

2️⃣ Tag pemain yang ingin disalin:

.slw @TAG

Atau:

.helslw @TAG

Bisa juga dengan reply pesan pemain:

.slw

Contoh:
.slw @YANS

Hasil:
✅ Header LW berhasil disalin
✅ History Game berhasil disalin
✅ Saldo berhasil disalin

Untuk melihat hasil:
.lwg

⚠️ Tidak bisa menyalin LW milik sendiri.
`
  }

  // ==============================
  // COMMAND TIDAK DITEMUKAN
  // ==============================
  else {
    text = 'Command tidak ditemukan.'
  }

  reply(text.trim())
  break
}
case 'admin': case 'promote': {
if (!isGroup) return reply('❗Khusus Grup')    
if (!isPremium) return reply('❌ Fitur khusus user premium')

const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')    

let users = m.mentionedJid[0] 
? m.mentionedJid[0] 
: m.quoted 
? m.quoted.sender 
: null

if (!users) return reply('‼️ 𝑻𝒂𝒈 𝒂𝒕𝒂𝒖 𝒓𝒆𝒑𝒍𝒚 𝒐𝒓𝒂𝒏𝒈 𝒚𝒂𝒏𝒈 𝒊𝒏𝒈𝒊𝒏 𝒅𝒊𝒋𝒂𝒅𝒊𝒌𝒂𝒏 𝒂𝒅𝒎𝒊𝒏.')

await xwyrken.groupParticipantsUpdate(m.chat, [users], 'promote')

reply('✅ Berhasil menjadikan admin')
}
break
case 'undadmin':
case 'und': {
if (!isGroup) return reply('❗Khusus Grup')
if (!isPremium) return reply('❌ Fitur khusus user premium')

const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')    

let users = m.mentionedJid[0] 
? m.mentionedJid[0] 
: m.quoted 
? m.quoted.sender 
: null

if (!users) return reply('‼️ 𝑻𝒂𝒈 𝒂𝒕𝒂𝒖 𝒓𝒆𝒑𝒍𝒚 𝒂𝒅𝒎𝒊𝒏 𝒚𝒂𝒏𝒈 𝒊𝒏𝒈𝒊𝒏 𝒅𝒊 𝒖𝒏𝒅 𝒂𝒅𝒎𝒊𝒏')

await xwyrken.groupParticipantsUpdate(m.chat, [users], 'demote')

reply('✅ Berhasil menghapus admin')
}
break            
case 'vote': 
case 'poll': {
  if (!isGroup) return reply('❌ KHUSUS GRUP')

  if (!isPremium)
    return reply('❌ KHUSUS ADMIN GRUP ATAU USER PREMIUM')
    
  const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')  

  if (!args.join(' '))
    return reply('❌ Contoh:\n/vote OPENN\n/vote GASSS , yuk , skip')

  // gabung teks lalu split koma
  const raw = args.join(' ')
  const parts = raw.split(',').map(v => v.trim()).filter(v => v)

  const title = parts[0]
  let options = parts.slice(1)

  // kalau opsi kurang dari 2 → pakai default
  if (options.length < 2) {
    options = ['Gassss', 'Gaskenn']
  }

  const pollMsg = await xwyrken.sendMessage(from, {
    poll: {
      name: title,
      values: options,
      selectableCount: 1
    }
  }, { quoted: m })

  // auto pin
  try {
    await xwyrken.chatModify(
      { pin: true },
      from,
      [pollMsg.key.id]
    )
  } catch (e) {
    console.log('Gagal pin polling')
  }
}
break 
     case 'bal2': case 'r': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  let text = ''

if (m.quoted?.text) {
  text = m.quoted.text
} else if (global.lastList?.[sender]) {
  text = global.lastList[sender]
} else {
  return m.reply('*❌ Belum ada list yang tersimpan.*')
}

  const emojis = ['🎱','🔥','🧧','🎯','💎','🪙','⚡','🍀']
  const emojiKategori = emojis[Math.floor(Math.random() * emojis.length)]
  const format = (n) => Number(n || 0).toLocaleString('id-ID')

  const suffixText = [
    'GASAKK CUAN',
    'DIKIT LAGI',
    'SIKAT BOS',
    'CUAN BANGET',
    'SLOT CUAN',
    'INFO ALL',
    'CUAN PARAH',
    'SUNG ROLL'
  ]

  const randomSuffix = suffixText[Math.floor(Math.random() * suffixText.length)]

  const lines = text.trim().split('\n')

  let kategori = []
let data = {}
let kategoriSekarang = null

const namaKategori = {}

  const playerBaru = []
  const playerLF = []
  const playerDone = []

  // ===== AMBIL DATA SALDO =====
  const fs = require('fs')
  const userFile = './database/userdata.json'
  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const saldoPemain = userData[sender]?.saldo || {}
  const warningLF = []

  // ===== PARSING LIST =====
  for (let line of lines) {
    line = line.trim()
    if (!line) continue

    // kategori
    const catMatch = line.match(/^(.+?)\s*:\s*$/)
    if (catMatch) {
      kategoriSekarang = catMatch[1]
      kategori.push(kategoriSekarang)
      data[kategoriSekarang] = []
      continue
    }

    // angka kategori
    if (kategoriSekarang) {
      const nums = line.match(/\d+/g)
      if (nums) data[kategoriSekarang].push(...nums.map(Number))
    }

    // player
    const pMatch = line.match(/^([A-Z0-9]+)\s+(\d+)(.*)$/i)
    if (pMatch) {

      const nama = pMatch[1].toUpperCase()

// Simpan kategori tempat nick muncul
if (!namaKategori[nama]) namaKategori[nama] = []
namaKategori[nama].push(kategoriSekarang)

const nominal = parseInt(pMatch[2])
const extra = pMatch[3].trim().toUpperCase()

      const isLF = /\bLF\b/.test(extra)
      const isDone = /\bD\b/.test(extra)

      const saldoDB = saldoPemain[nama]

      // PLAYER LF
// ambil data pernahLF

// deteksi LF: manual / saldo minus / pernah LF
const isLF_DB = (saldoDB !== undefined && saldoDB < 0)

if (isLF || isLF_DB) {
  if (saldoDB !== undefined) {
    const totalLF = saldoDB - nominal
    playerLF.push(`${nama} ${nominal} (${totalLF})`)
  } else {
    playerLF.push(`${nama} ${nominal}`)
  }
    if (!isLF && isLF_DB) {
  warningLF.push(` ⚠️ Tulis LF di nick *${nama}*`)
}
  continue
}

      // PLAYER DONE TF
      if (isDone) {
        playerDone.push(`${nama} ${nominal}`)
        continue
      }

      // SALDO KURANG
      if (saldoDB !== undefined && saldoDB < nominal) {
        const kurang = saldoDB - nominal
        playerBaru.push(`${nama} ${kurang}`)
        continue
      }

      // PLAYER BARU
      if (saldoDB === undefined) {
        playerBaru.push(`${nama} ${nominal}`)
      }
    }
  }

  let outputDouble = ''

for (const nama in namaKategori) {
  // kategori unik tempat nama muncul
  const list = [...new Set(namaKategori[nama])]

  // hanya tampil jika nama muncul lebih dari sekali
  if (namaKategori[nama].length > 1) {
    outputDouble += ` ⚠️ Nick *${nama}* double di ${list.map(v => v.toUpperCase()).join(' & ')}\n`
  }
}

outputDouble = outputDouble.trim()
         
  // ===== HITUNG KATEGORI =====
  let outputKategori = ''
  let totals = []
  let totalSaldo = 0

  kategori.forEach(k => {
    const total = data[k].reduce((a,b)=>a+b,0)
    totals.push({ nama: k, total })
    totalSaldo += total

    outputKategori += `*${k.toUpperCase()}* : ${data[k].map(v => format(v)).join(', ')} : *${format(total)}*\n`
  })

  // ===== OUTPUT PLAYER =====
 if (warningLF.length) {
  playerLF.push(...warningLF.map(w => w.trim()))
}        
 let outputPlayer = ''

if (playerBaru.length) {
  outputPlayer += `*「 _PLAYER NEW_ 」*\n`
  outputPlayer += playerBaru.map(p => {
  const s = p.split(' ')
  return ` ⪼ _${s[0]} ${format(s[1])}_`
}).join('\n')
}

if (playerLF.length) {
  if (outputPlayer) outputPlayer += '\n\n'
  outputPlayer += `*「 _PLAYER LF_ 」*\n`
  outputPlayer += playerLF.map(p => {
  const m = p.match(/^(\S+)\s+(-?\d+)(?:\s+\((-?\d+)\))?/)
  if (!m) return ` ⪼ ${p}`

  const nama = m[1]
  const nominal = format(m[2])

  if (m[3] !== undefined) {
    return ` ⪼ _${nama} ${nominal} (${format(m[3])})_`
  }

  return ` ⪼ _${nama} ${nominal}_`
}).join('\n')
}

if (playerDone.length) {
  if (outputPlayer) outputPlayer += '\n\n'
  outputPlayer += `*「 _DONE TF_ 」*\n`
  outputPlayer += playerDone.map(p => {
  const s = p.split(' ')
  return ` ⪼ _${s[0]} ${format(s[1])}_`
}).join('\n')
}
               
  // ===== HASIL =====
  const a = totals[0]
  const b = totals[1]

  if (a && b) {

    const selisih = Math.abs(a.total - b.total)
    const rendah = a.total < b.total ? a : b
    
    let teksSelisih = selisih <= 10 ? 'ALL ROLL' : 'ALL // ECER'

    if (selisih === 0) {
    if (!global.lastH) global.lastH = {}
delete global.lastH[sender] 

await m.reply(
`*「 _RINGKASAN_ 」*
 ${outputKategori.replace(/\n$/, '').replace(/\n/g, '\n ')}
 ⪼ Total *${format(totalSaldo)}*
 ⪼ Seimbang${outputDouble ? `\n\n${outputDouble}` : ''}${outputPlayer ? `\n\n${outputPlayer}` : ''}`.trim()
)

      await xwyrken.sendMessage(from, { 
        text: '*CEK NAMA + NOMINAL MASING"*\n*DRAMA UDAH ROLL HANGUS‼*' 
      })

    } else {

    await m.reply(
`*「 _RINGKASAN_ 」*
 ${outputKategori.replace(/\n$/, '').replace(/\n/g, '\n ')}
 ⪼ Total *${format(totalSaldo)}*
 ⪼ Selisih *${rendah.nama.toUpperCase()} -${format(selisih)}*${outputDouble ? `\n\n${outputDouble}` : ''}${outputPlayer ? `\n\n${outputPlayer}` : ''}`.trim()
)
        
      if (!global.lastH) global.lastH = {}

global.lastH[sender] = `*${rendah.nama.toUpperCase()} -${format(selisih)} ${teksSelisih}*`
    }
  }
}
break            
          case 'kick': {
  try {
    if (!isGroup) return m.reply('⚠️ Hanya bisa di grup!');  
    if (!isPremium) return m.reply('❌ Fitur ini hanya untuk pengguna premium.');

     const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP');
      
    // Debug: pastikan command kebaca
    console.log('[CMD] kick dipanggil oleh', m.sender, 'di', m.chat);
    await m.reply('🕐 Menerima perintah, sedang memproses...');

    // Ambil metadata grup + peserta
    const groupMetadata = await xwyrken.groupMetadata(m.chat);
    const participants = groupMetadata?.participants || [];

    // Ambil target: prefer mention WA, lalu manual @nomor, lalu reply
    let users = [];
    if (m.mentionedJid && m.mentionedJid.length) {
      users = m.mentionedJid;
    } else if (m.text && /@(\d{5,16})/g.test(m.text)) {
      // ambil semua pola @628123...
      users = Array.from(m.text.match(/@(\d{5,16})/g))
        .map(v => v.replace('@', '') + '@s.whatsapp.net');
    } else if (m.quoted && m.quoted.sender) {
      users = [m.quoted.sender];
    }

    // bersihkan & unikkan
    users = users
      .filter(Boolean)
      .map(u => (u.endsWith('@s.whatsapp.net') ? u : u))
      .filter((v, i, a) => a.indexOf(v) === i);

    if (!users.length) return m.reply('Tag atau reply ke anggota yang mau dikeluarkan! (pastikan menggunakan mention WA atau format @628...)');

    // Proses masing-masing user
    let success = [];
    let failed = [];

    for (let user of users) {
      try {
        // cek apakah ada di peserta grup dan apakah admin
        const participant = participants.find(p => (p.id === user || p.jid === user));
        const isAdminParticipant = participant && (participant.admin || participant.isAdmin || participant.role === 'admin');

        if (isAdminParticipant) {
          failed.push({ user, reason: 'admin' });
          await xwyrken.sendMessage(m.chat, { text: `⚠️ Tidak bisa mengeluarkan admin: @${user.split('@')[0]}`, mentions: [user] });
          continue;
        }

        // lakukan kick
        await xwyrken.groupParticipantsUpdate(m.chat, [user], 'remove');
        success.push(user);

        // reaksi kecil ke pesan command untuk feedback (jika mendukung)
        try { await xwyrken.sendMessage(m.chat, { react: { text: '⚔️', key: m.key } }); } catch (e) { /* ignore reaction errors */ }

        // jeda supaya tidak kena rate limit
        await new Promise(res => setTimeout(res, 1200));
      } catch (e) {
        console.error('[KICK ERROR]', user, e);
        failed.push({ user, reason: e?.message || 'unknown' });
      }
    }

    // Ringkasan hasil
    let resultMsg = '';
    if (success.length) {
      resultMsg += `✅ Berhasil mengeluarkan: ${success.map(u => '@' + u.split('@')[0]).join(', ')}\n`;
    }
    if (failed.length) {
      resultMsg += `❌ Gagal: ${failed.map(f => `@${f.user.split('@')[0]} (${f.reason})`).join(', ')}\n`;
    }
    if (!resultMsg) resultMsg = 'Tidak ada aksi yang dilakukan.';

    await xwyrken.sendMessage(m.chat, { text: resultMsg, mentions: [...success, ...failed.map(f => f.user)] });
  } catch (err) {
    console.error('[CASE KICK FATAL]', err);
    m.reply('❌ Terjadi kesalahan saat memproses perintah kick. Cek console server.');
  }
}
break
          case "del": case "d": {
  if (!isGroup) return reply('⚠️ KHUSUS GRUP')
if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!m.quoted) return reply('❗ Balas pesan yang ingin dihapus.')

  try {
    await xwyrken.sendMessage(from, {
      delete: {
        remoteJid: from,
        fromMe: false,
        id: m.quoted.id,
        participant: m.quoted.sender
      }
    })
  } catch (e) {
    reply('❌ Gagal menghapus pesan.')
  }
}
break
      
      case 'back': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const fs = require('fs')
  const userFile = './database/userdata.json'
  const gameFile = './all/database/gamehistory.json'
  const lwFile = './all/database/lwinfo.json'
  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameData = fs.existsSync(gameFile) ? JSON.parse(fs.readFileSync(gameFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  const namaUser = lwData[id] || ''

  if (!userData[id]) userData[id] = {}
  if (!userData[id].backupSaldo) userData[id].backupSaldo = {}
  if (!userData[id].saldo) userData[id].saldo = {}

  // Kembalikan saldo dari backup
  userData[id].saldo = { ...userData[id].backupSaldo }

  // Hapus game terakhir
  if (Array.isArray(gameData[id]) && gameData[id].length > 0) {
    gameData[id].pop()
  }

  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))
  fs.writeFileSync(gameFile, JSON.stringify(gameData, null, 2))

  // Buat ulang output game & saldo
  const games = gameData[id] || []
  let teks = `*三⟢ Succes Back*\nKetik .lwg untuk melihat perubahan`

  await xwyrken.sendMessage(from, { react: { text: '✅', key: m.key } })

await xwyrken.sendMessage(from, { 
  text: teks 
}, { 
  quoted: m 
})
}
break
case "payment": case "pay": {

const teksPayment = `*SEWA BOT TF QRIS DI ATAS*
_SS BUKTI SEND KE_ : 087890308091

*SEWA BOT YANS*
- 2 JAM : 1.800
- 12 JAM : 2.000
- 1 HARI : 2.300
- 3 HARI : 5.000
- 7 HARI : 10.000
- 14 HARI : 15.000 
- 30 HARI : 20.000 
- PERMANEN : 25.000

*Link GB Bot :*
https://chat.whatsapp.com/Lxsnt8cEeYRHA6uElwBmJ2?s=cl&p=i&mlu=4&ilr=4

𝐁𝐞𝐥𝐢 𝐒𝐂 𝐛𝐨𝐭 𝐜𝐡𝐚𝐭 𝐨𝐰𝐧𝐞𝐫 (𝐘𝐚𝐧𝐬)`

await xwyrken.sendMessage(m.chat, {
image: { url: 'https://i.ibb.co.com/1fr1gqSM/IMG-5069.png' }, // link foto qris
caption: teksPayment
}, { quoted: m })

}
break
case 'setlw': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, {
    react: { text: `❌`, key: m.key }
  })

  const fs = require('fs')
  const path = require('path')

  const dbPath = './all/database'
  const filePath = path.join(dbPath, 'lwinfo.json')

  if (!fs.existsSync(dbPath))
    fs.mkdirSync(dbPath, { recursive: true })

  const text = args.join(" ")

  let lwData = {}
  if (fs.existsSync(filePath)) {
    try {
      lwData = JSON.parse(fs.readFileSync(filePath))
    } catch {
      lwData = {}
    }
  }

  if (!text) {
    return reply(
`> *CONTOH BIASA‼️ :*
.setlw ADMIN YANS
DEV IP12
ROLL SAFARI
DANA 089519666577
QRIS YANS STR

> *CONTOH DENGAN TITLE‼️ :*
.setlw ADMIN YANS
DEV IP12
ROLL SAFARI

#SALDO +
#SALDO -`
    )
  }

  const lines = text
  .split('\n')
  .map(v => v.trim())
  .filter(v => v)

  let playerTitle = null
  let lfTitle = null

  const lwLines = []
  for (const line of lines) {
  const clean = line.trim()

  if (clean.startsWith('#')) {
    if (!playerTitle) {
      playerTitle = clean.replace('#', '').trim()
    } else if (!lfTitle) {
      lfTitle = clean.replace('#', '').trim()
    }
  } else {
    lwLines.push(clean)
  }
}

  lwData[sender] = {
    text: lwLines.join('\n'),
    playerTitle,
    lfTitle
  }

  fs.writeFileSync(filePath, JSON.stringify(lwData, null, 2))

  let hasil = `*三⟢ Set Lw Saved*\n${lwLines.join('\n')}`

if (playerTitle || lfTitle) {
  hasil += `\n\n*Berhasil Set :*`
  if (playerTitle) hasil += `\n${playerTitle}`
  if (lfTitle) hasil += `\n${lfTitle}`
}

reply(hasil.trim())
}
break
        case 'bal': case 'r2': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!m.quoted || !m.quoted.text) return m.reply('*❌ Reply list nya tolol*');

  const lines = m.quoted.text.trim().split('\n');

  let kategori1 = '';
  let kategori2 = '';
  let angka1 = [];
  let angka2 = [];
  let kategoriSekarang = null;

  for (let line of lines) {
    line = line.trim();

    const kategoriMatch = line.match(/^(.+?)\s*:\s*$/); // cocokkan baris kategori
    if (kategoriMatch) {
      const namaKategori = kategoriMatch[1].trim();
      if (!kategori1) {
        kategori1 = namaKategori;
        kategoriSekarang = 'k1';
      } else if (!kategori2) {
        kategori2 = namaKategori;
        kategoriSekarang = 'k2';
      } else {
        kategoriSekarang = null; // kategori ketiga? abaikan
      }
      continue;
    }

    // jika sedang dalam salah satu kategori
    if (kategoriSekarang) {
      const matchAngka = line.match(/\d+/g);
      if (matchAngka) {
        const angka = matchAngka.map(v => parseInt(v));
        if (kategoriSekarang === 'k1') angka1.push(...angka);
        if (kategoriSekarang === 'k2') angka2.push(...angka);
      }
    }
  }

  const total1 = angka1.reduce((a, b) => a + b, 0);
  const total2 = angka2.reduce((a, b) => a + b, 0);
  const totalSemua = total1 + total2;

  const isImbang = total1 === total2;
  const selisih = Math.abs(total1 - total2);
  const saldoStr = `${totalSemua}K` + (totalSemua > 30 ? ' 🎉' : '');

  // ===== EMOJI RANDOM =====
  
 const suffixText = [
  'GASAKK CUAN',
  'DIKIT LAGI',
  'SIKAT BOS',
  'CUAN BANGET',
  'SLOT CUAN',
  'INFO ALL',
  'CUAN PARAH',
  'SUNG ROLL'  
]

const randomSuffix = suffixText[Math.floor(Math.random() * suffixText.length)]

const emojiKategori = ['🏀','🎀','⚽','⭐','🎲','💥','⚡','☘️'];

function randEmoji() {
  return emojiKategori[Math.floor(Math.random() * emojiKategori.length)];
}

// ===== PAKAI 1 EMOJI UNTUK 1 PESAN =====
const emojiPakai = randEmoji();

// ===== OUTPUT =====
let output = `${emojiPakai} *${kategori1}* : [ ${angka1.join(', ')} ] : *${total1}*\n\n`;
output += `${emojiPakai} *${kategori2}* : [ ${angka2.join(', ')} ] : *${total2}*\n\n`;

if (isImbang) {
  // Tambahkan hasil SEIMBANG
  output += `✅ *${kategori1}* DAN *${kategori2}* SEIMBANG`;

  // Kirim dulu hasil perbandingan (output)
  await m.reply(output);

  // Baru kirim pesan lanjutan
  await xwyrken.sendMessage(from, { text: '*CEK NAMA + NOMINAL MASING"*\n*DRAMA UDAH ROLL HANGUS‼*' });
    

} else {
  const rendah  = total1 < total2 ? kategori1 : kategori2;
  const tinggi  = total1 > total2 ? kategori1 : kategori2;

  // Tambahkan hasil perbandingan
  output += `❌ *${rendah.toUpperCase()}* - *${selisih}* DARI *${tinggi.toUpperCase()}*`;

  // Kirim dulu hasil perbandingan
  await m.reply(output);

  // Baru kirim pesan lanjutan
  await xwyrken.sendMessage(from, { text: `*${rendah.toUpperCase()} -${selisih} ${randomSuffix}*` });
}
break;
}           
case 'setpp': {
  if (!isGroup) return reply('❗ Hanya bisa di grup!')
  if (!isPremium) return reply('❌ Khusus pengguna premium!')
  
 const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')   

  if (!m.quoted || !/image/.test(m.quoted.mtype))
    return reply('📸 Reply ke gambar yang ingin dijadikan foto profil grup!')

  try {
    const media = await m.quoted.download()
    if (typeof xwyrken.updateProfilePicture === 'function') {
      await xwyrken.updateProfilePicture(m.chat, media)
    } else {
      await xwyrken.query({
        tag: 'iq',
        attrs: { to: m.chat, type: 'set', xmlns: 'w:profile:picture' },
        content: [{ tag: 'picture', attrs: { type: 'image' }, content: media }]
      })
    }
    reply('Foto profil grup berhasil diubah🖼️')
  } catch (e) {
    console.error(e)
    reply('❌ Gagal mengubah foto profil grup!')
  }
  break
}
case "ppgb":
case "kamher":
case "pp": {
    if (!m.isGroup) return reply("❌ Group Only");
    
    try {
        let ppUrl;
        try {
            ppUrl = await xwyrken.profilePictureUrl(m.chat, 'image');
        } catch {
            ppUrl = null;
        }

        if (!ppUrl) return reply("⚠️ Grup Tidak Memiliki PP");

        await xwyrken.sendMessage(
            m.chat,
            { image: { url: ppUrl }, caption: "" },
            { quoted: m }
        );
    } catch (err) {
        console.error("ERROR ambilppgb:", err);
        reply("❌ Gagal Ambil Pp Gb");
    }
break;
}            
case 'slw':
case 'salinlw': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, {
    react: { text: '❌', key: m.key }
  })

  const fs = require('fs')

  const userFile = './database/userdata.json'
  const gameFile = './all/database/gamehistory.json'
  const lwFile = './all/database/lwinfo.json'

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameData = fs.existsSync(gameFile) ? JSON.parse(fs.readFileSync(gameFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  // Ambil target (tag / reply)
  let target = null

  if (m.mentionedJid && m.mentionedJid.length) {
    target = m.mentionedJid[0]
  } else if (m.quoted) {
    target = m.quoted.sender
  }

  if (!target) {
    return reply(
`⚠️ *Cara Penggunaan Fitur Salin LW :*

1️⃣ Ketik *.reset*
2️⃣ Ketik *.slw @TAG*`
        )
  }

  if (target == sender) {
    return reply('❌ Tidak bisa menyalin LW milik sendiri.')
  }

  // Cek apakah target punya data
  const adaLW = !!lwData[target]
  const adaGame = !!gameData[target]
  const adaUser = !!userData[target]

  if (!adaLW && !adaGame && !adaUser) {
    return reply('❌ Target belum mempunyai data LW.')
  }

  // ===== LW INFO =====
  if (adaLW) {
    lwData[sender] = JSON.parse(JSON.stringify(lwData[target]))
  }

  // ===== GAME HISTORY =====
  if (adaGame) {
    gameData[sender] = JSON.parse(JSON.stringify(gameData[target]))
  }

  // ===== USER DATA =====
  if (adaUser) {
    if (!userData[sender]) userData[sender] = {}

    userData[sender].saldo = JSON.parse(JSON.stringify(userData[target].saldo || {}))
    userData[sender].pernahLF = JSON.parse(JSON.stringify(userData[target].pernahLF || {}))
    userData[sender].backupSaldo = JSON.parse(JSON.stringify(userData[target].backupSaldo || {}))
  }

  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))
  fs.writeFileSync(gameFile, JSON.stringify(gameData, null, 2))
  fs.writeFileSync(lwFile, JSON.stringify(lwData, null, 2))

  reply(
`*三⟢ Salin LW Berhasil*

👤 *Dari* : @${target.split('@')[0]}
👤 *Ke* : @${sender.split('@')[0]}

✅ Header LW berhasil disalin
✅ History Game berhasil disalin
✅ Saldo berhasil disalin

*Ketik .lwg untuk melihat*`,
  { mentions: [target, sender] }
  )
}
break            
case 'watas':
case 'wbawah': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: '❌', key: m.key }})

  const winner = command === 'watas' ? 'ATAS' : 'BAWAH'

  if (!m.quoted || !m.quoted.text)
    return reply('❗Reply list angka nya')

  const fs = require('fs')
  const path = './all/database'
  const userFile = './database/userdata.json'
  const gameLogFile = `${path}/gamehistory.json`
  const jancoFile = `${path}/janco.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}
  const jancoData = fs.existsSync(jancoFile) ? JSON.parse(fs.readFileSync(jancoFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  if (!userData[id]) userData[id] = {}
  userData[id].saldo = userData[id].saldo || {}
  userData[id].pernahLF = userData[id].pernahLF || {}

  const lwText = lwData[id] || '*⁉️ BELUM DI SET MELALUI .setlw*'

  const lines = m.quoted.text.split('\n')
  let current = ''
  let data = { 'ATAS': [], 'BAWAH': [] }

  // ===== PARSE LIST =====
  for (let line of lines) {
    if (/^atas\s*atas\s*:?\s*$/i.test(line)) { current = 'ATAS'; continue }
    if (/^bawah\s*bawah\s*:?\s*$/i.test(line)) { current = 'BAWAH'; continue }

    const match = line.trim().match(/^([^\d]+)\s+(\d+)(\w*)$/i)
    if (!match || !current) continue

    let [, nama, angkaStr, huruf] = match
    nama = nama.trim().toUpperCase()
    const angka = parseInt(angkaStr)
    huruf = (huruf || '').toLowerCase()

    if (huruf === 'lf') userData[id].pernahLF[nama] = true
    data[current].push({ nama, angka, huruf })
  }            
    
  const getFee = (n) => {
  if (n <= 9) return 1
  if (n <= 19) return 2
  if (n <= 29) return 3
  if (n <= 39) return 4
  if (n <= 49) return 5
  if (n <= 59) return 6
  if (n <= 69) return 7
  if (n <= 79) return 8
  if (n <= 89) return 9
  if (n <= 99) return 10
  if (n <= 109) return 11
  if (n <= 119) return 12
  if (n <= 129) return 13
  if (n <= 139) return 14
  if (n <= 149) return 15
  if (n <= 159) return 16
  if (n <= 169) return 17
  if (n <= 179) return 18
  if (n <= 189) return 19
  if (n <= 199) return 20
  if (n <= 209) return 21
  if (n <= 219) return 22
  if (n <= 229) return 23
  if (n <= 239) return 24
  if (n <= 249) return 25
  if (n <= 259) return 26
  if (n <= 269) return 27
  if (n <= 279) return 28
  if (n <= 289) return 29
  if (n <= 299) return 30
  if (n <= 309) return 31
  if (n <= 319) return 32
  if (n <= 329) return 33
  if (n <= 339) return 34
  if (n <= 349) return 35
  if (n <= 359) return 36
  if (n <= 369) return 37
  if (n <= 379) return 38
  if (n <= 389) return 39
  if (n <= 399) return 40
  if (n <= 409) return 41
  if (n <= 419) return 42
  if (n <= 429) return 43
  if (n <= 439) return 44
  if (n <= 449) return 45
  if (n <= 459) return 46
  if (n <= 469) return 47
  if (n <= 479) return 48
  if (n <= 489) return 49
  if (n <= 499) return 50
  if (n <= 509) return 51
  if (n <= 519) return 52
  if (n <= 529) return 53
  if (n <= 539) return 54
  if (n <= 549) return 55
  if (n <= 559) return 56
  if (n <= 569) return 57
  if (n <= 579) return 58
  if (n <= 589) return 59
  if (n <= 599) return 60
  if (n <= 609) return 61
  if (n <= 619) return 62
  if (n <= 629) return 63
  if (n <= 639) return 64
  if (n <= 649) return 65
  if (n <= 659) return 66
  if (n <= 669) return 67
  if (n <= 679) return 68
  if (n <= 689) return 69
  if (n <= 699) return 70
  if (n <= 709) return 71
  if (n <= 719) return 72
  if (n <= 729) return 73
  if (n <= 739) return 74
  if (n <= 749) return 75
  if (n <= 759) return 76
  if (n <= 769) return 77
  if (n <= 779) return 78
  if (n <= 789) return 79
  if (n <= 799) return 80
  if (n <= 809) return 81
  if (n <= 819) return 82
  if (n <= 829) return 83
  if (n <= 839) return 84
  if (n <= 849) return 85
  if (n <= 859) return 86
  if (n <= 869) return 87
  if (n <= 879) return 88
  if (n <= 889) return 89
  if (n <= 899) return 90
  if (n <= 909) return 91
  if (n <= 919) return 92
  if (n <= 929) return 93
  if (n <= 939) return 94
  if (n <= 949) return 95
  if (n <= 959) return 96
  if (n <= 969) return 97
  if (n <= 979) return 98
  if (n <= 989) return 99
  if (n <= 999) return 100
  if (n <= 1009) return 102
  if (n <= 1109) return 103
  if (n <= 1119) return 104
  if (n <= 1129) return 105
  if (n <= 1139) return 106
  if (n <= 1149) return 107
  if (n <= 1159) return 108
  if (n <= 1169) return 109
  if (n <= 1179) return 110
  if (n <= 1189) return 111
  if (n <= 1199) return 112
  if (n <= 1209) return 113
  if (n <= 1219) return 114
  if (n <= 1229) return 115
  if (n <= 1239) return 116
  if (n <= 1249) return 117
  if (n <= 1259) return 118
  if (n <= 1269) return 119
  if (n <= 1279) return 120
  if (n <= 1289) return 121
  if (n <= 1299) return 122
  if (n <= 1309) return 123
  if (n <= 1319) return 124
  if (n <= 1329) return 125
  if (n <= 1339) return 126
  if (n <= 1349) return 127
  if (n <= 1359) return 128
  if (n <= 1369) return 129
  if (n <= 1379) return 130
  if (n <= 1389) return 131
  if (n <= 1399) return 132
  if (n <= 1409) return 133
  if (n <= 1419) return 134
  if (n <= 1429) return 135
  if (n <= 1439) return 136
  if (n <= 1449) return 137
  if (n <= 1459) return 138
  if (n <= 1469) return 139
  if (n <= 1479) return 140
  if (n <= 1489) return 141
  if (n <= 1499) return 142
  if (n <= 1509) return 143
  if (n <= 1519) return 144
  if (n <= 1529) return 145
  
  
  
  
  
  

  // di atas 60000 → lanjut nambah 1000 per 10k
  // ambil kelipatan 10000
  const extra = Math.floor((n - 50000) / 10000) + 1
  return 6000 + (extra * 1000)
}
// ===== PROSES SALDO (SAMA WB) =====
  for (let team of ['1', '2']) {
    const menang = team === winner
    for (let { nama, angka, huruf } of data[team]) {
      const fee = getFee(angka)
      const sAwal = userData[id].saldo[nama] ?? 0
      let sAkhir = 0

      if (menang) {
        sAkhir = huruf === 'lf'
          ? sAwal + (angka - fee)
          : (sAwal > 0 ? sAwal + (angka - fee) : angka * 2 - fee)
      } else {
        sAkhir = huruf === 'lf' ? sAwal - angka : Math.max(0, sAwal - angka)
      }

      userData[id].saldo[nama] = sAkhir
    }
  }

  // ===== TOTAL =====
  const totalBL = data[winner].reduce((a, b) => a + b.angka, 0)
  const totalFee = data[winner].reduce((a, b) => a + getFee(b.angka), 0)

  jancoData[id] = { n: totalBL, b: totalFee }
  fs.writeFileSync(jancoFile, JSON.stringify(jancoData, null, 2))
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

const winnerLabel = command === 'angka1' ? 'ANGKA 1' : 'ANGKA 2'
// ===== GAME LOG (TOTAL BL + FEE) =====
if (!gameLog[id]) gameLog[id] = []
if (gameLog[id].length < 30000) {
  gameLog[id].push(`${winnerLabel} (${totalBL}) / ${totalFee}`)
  fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))
}

await xwyrken.sendMessage(m.chat, { react: { text: '✅', key: m.key }})

// ===== OUTPUT HISTORY (TOTAL BL + FEE TAMPIL) =====
const jid = m.sender
const nomor = jid.split('@')[0]

let out = `${lwText}\n\n*LAST WIN* @${nomor}\n`

for (let i = 0; i < gameLog[id].length; i++) {
  let gameText = gameLog[id][i]

  // rapikan spasi angka & huruf (B28 → B 28)
  gameText = gameText
    .replace(/(\d)([A-Za-z])/g, '$1 $2')
    .replace(/([A-Za-z])(\d)/g, '$1 $2')

  out += `*GAME ${i + 1}* : ${gameText}\n`
}
  
// ===== SALDO =====
const semuaNama = Object.entries(userData[id].saldo || {})

const pemainPositif = semuaNama.filter(([_, saldo]) => saldo > 0)

const maxSaldo = pemainPositif.length
  ? Math.max(...pemainPositif.map(([_, saldo]) => saldo))
  : 0

const positif = pemainPositif.map(([nama, saldo]) => {
  const emoji = saldo === maxSaldo ? ' 🔥' : ''
  return `${nama} ${saldo}${emoji}`
})

const maxNegatif = Math.max(
  0,
  ...semuaNama
    .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
    .map(([_, saldo]) => Math.abs(saldo))
)

const negatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])) // 🔥 TAMBAH INI
  .map(([nama, saldo]) => {
  const emoji = Math.abs(saldo) === maxNegatif ? ' 😴' : ''
  return `${nama} ${saldo}${emoji}`
})

const totalPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .reduce((a, [, saldo]) => a + saldo, 0)

const totalNegatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .reduce((a, [, saldo]) => a + saldo, 0)

out += `\n*SALDO PEMAIN (${totalPositif})*\n${positif.join('\n') || '(0)'}\n\n`
out += `*SALDO LF (${totalNegatif})*\n${negatif.join('\n') || '(0)'}`  

// BUTTON
const buttons = [
  {
    buttonId: "back",
    buttonText: { displayText: "BACK" },
    type: 1
  }
];

await xwyrken.sendMessage(from, {
  text: out,
  footer: "𝐘𝐀𝐍𝐒 𝐁𝐎𝐓𝐙",
  buttons,
  headerType: 1,
  mentions: [jid] // 🔥 WAJIB BIAR TAG HIJAU
}, { quoted: m });

}
break;   
case 'wb':
case 'wk': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const winner = command === 'wb' ? 'B' : 'K'
  const skor = args.join(' ').toUpperCase()
  if (!skor) return reply('❗Gunakan: *.wb skor* atau *.wk skor*')
  if (!m.quoted || !m.quoted.text) return reply("‼️ *𝑹𝒆𝒂𝒑𝒍𝒚 𝒍𝒊𝒔𝒕 𝒏𝒚𝒂.*")

  const fs = require('fs')
  const path = './all/database'
  const userFile = './database/userdata.json'
  const gameLogFile = `${path}/gamehistory.json`
  const infoFile = `${path}/info.json`
  const jancoFile = `${path}/janco.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}
  const allInfo = fs.existsSync(infoFile) ? JSON.parse(fs.readFileSync(infoFile)) : {}
  const jancoData = fs.existsSync(jancoFile) ? JSON.parse(fs.readFileSync(jancoFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  if (!userData[id]) userData[id] = {}
  userData[id].saldo = userData[id].saldo || {}
  userData[id].pernahLF = userData[id].pernahLF || {}

  const lwInfo = lwData[id]

const lwText = typeof lwInfo === 'object'
  ? (lwInfo.text || '*⁉️ BELUM DI SET MELALUI .setlw*')
  : (lwInfo || '*⁉️ BELUM DI SET MELALUI .setlw*')

const playerTitle = lwInfo?.playerTitle || 'SALDO PEMAIN'
const lfTitle = lwInfo?.lfTitle || 'SALDO LF'

  const toSuperscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')
  const toSubscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')

  const lines = m.quoted.text.split('\n')
  let current = ''
  let data = { B: [], K: [] }

  for (let line of lines) {
    if (/^(b|besar)\s*:?\s*$/i.test(line)) { 
  current = 'B'
  continue 
}

if (/^(k|kecil)\s*:?\s*$/i.test(line)) { 
  current = 'K'
  continue 
}

    const match = line.trim().match(/^([^\d]+)\s+(\d+)\s*(lf)?\s*(.*)$/i)
    if (!match || !current) continue

    let [, nama, angkaStr, huruf] = match
    nama = nama.trim().toUpperCase()
    const angka = parseInt(angkaStr)
    huruf = huruf?.toLowerCase() || ''

    if (huruf === 'lf') {
      userData[id].pernahLF[nama] = true
    }

    data[current].push({ nama, angka, huruf })
  }

  userData[id].backupSaldo = JSON.parse(JSON.stringify(userData[id].saldo))

  const getFee = (n) => {
  if (n <= 9) return 1
  if (n <= 19) return 2
  if (n <= 29) return 3
  if (n <= 39) return 4
  if (n <= 49) return 5
  if (n <= 59) return 6
  if (n <= 69) return 7
  if (n <= 79) return 8
  if (n <= 89) return 9
  if (n <= 99) return 10
  if (n <= 109) return 11
  if (n <= 119) return 12
  if (n <= 129) return 13
  if (n <= 139) return 14
  if (n <= 149) return 15
  if (n <= 159) return 16
  if (n <= 169) return 17
  if (n <= 179) return 18
  if (n <= 189) return 19
  if (n <= 199) return 20
  if (n <= 209) return 21
  if (n <= 219) return 22
  if (n <= 229) return 23
  if (n <= 239) return 24
  if (n <= 249) return 25
  if (n <= 259) return 26
  if (n <= 269) return 27
  if (n <= 279) return 28
  if (n <= 289) return 29
  if (n <= 299) return 30
  if (n <= 309) return 31
  if (n <= 319) return 32
  if (n <= 329) return 33
  if (n <= 339) return 34
  if (n <= 349) return 35
  if (n <= 359) return 36
  if (n <= 369) return 37
  if (n <= 379) return 38
  if (n <= 389) return 39
  if (n <= 399) return 40
  if (n <= 409) return 41
  if (n <= 419) return 42
  if (n <= 429) return 43
  if (n <= 439) return 44
  if (n <= 449) return 45
  if (n <= 459) return 46
  if (n <= 469) return 47
  if (n <= 479) return 48
  if (n <= 489) return 49
  if (n <= 499) return 50
  if (n <= 509) return 51
  if (n <= 519) return 52
  if (n <= 529) return 53
  if (n <= 539) return 54
  if (n <= 549) return 55
  if (n <= 559) return 56
  if (n <= 569) return 57
  if (n <= 579) return 58
  if (n <= 589) return 59
  if (n <= 599) return 60
  if (n <= 609) return 61
  if (n <= 619) return 62
  if (n <= 629) return 63
  if (n <= 639) return 64
  if (n <= 649) return 65
  if (n <= 659) return 66
  if (n <= 669) return 67
  if (n <= 679) return 68
  if (n <= 689) return 69
  if (n <= 699) return 70
  if (n <= 709) return 71
  if (n <= 719) return 72
  if (n <= 729) return 73
  if (n <= 739) return 74
  if (n <= 749) return 75
  if (n <= 759) return 76
  if (n <= 769) return 77
  if (n <= 779) return 78
  if (n <= 789) return 79
  if (n <= 799) return 80
  if (n <= 809) return 81
  if (n <= 819) return 82
  if (n <= 829) return 83
  if (n <= 839) return 84
  if (n <= 849) return 85
  if (n <= 859) return 86
  if (n <= 869) return 87
  if (n <= 879) return 88
  if (n <= 889) return 89
  if (n <= 899) return 90
  if (n <= 909) return 91
  if (n <= 919) return 92
  if (n <= 929) return 93
  if (n <= 939) return 94
  if (n <= 949) return 95
  if (n <= 959) return 96
  if (n <= 969) return 97
  if (n <= 979) return 98
  if (n <= 989) return 99
  if (n <= 999) return 100
  if (n <= 1009) return 102
  if (n <= 1109) return 103
  if (n <= 1119) return 104
  if (n <= 1129) return 105
  if (n <= 1139) return 106
  if (n <= 1149) return 107
  if (n <= 1159) return 108
  if (n <= 1169) return 109
  if (n <= 1179) return 110
  if (n <= 1189) return 111
  if (n <= 1199) return 112
  if (n <= 1209) return 113
  if (n <= 1219) return 114
  if (n <= 1229) return 115
  if (n <= 1239) return 116
  if (n <= 1249) return 117
  if (n <= 1259) return 118
  if (n <= 1269) return 119
  if (n <= 1279) return 120
  if (n <= 1289) return 121
  if (n <= 1299) return 122
  if (n <= 1309) return 123
  if (n <= 1319) return 124
  if (n <= 1329) return 125
  if (n <= 1339) return 126
  if (n <= 1349) return 127
  if (n <= 1359) return 128
  if (n <= 1369) return 129
  if (n <= 1379) return 130
  if (n <= 1389) return 131
  if (n <= 1399) return 132
  if (n <= 1409) return 133
  if (n <= 1419) return 134
  if (n <= 1429) return 135
  if (n <= 1439) return 136
  if (n <= 1449) return 137
  if (n <= 1459) return 138
  if (n <= 1469) return 139
  if (n <= 1479) return 140
  if (n <= 1489) return 141
  if (n <= 1499) return 142
  if (n <= 1509) return 143
  if (n <= 1519) return 144
  if (n <= 1529) return 145
  
  
  
  
  
  

  // di atas 60000 → lanjut nambah 1000 per 10k
  // ambil kelipatan 10000
  const extra = Math.floor((n - 50000) / 10000) + 1
  return 6000 + (extra * 1000)
}

  for (let team of ['B', 'K']) {
    const menang = team === winner
    for (let { nama, angka, huruf } of data[team]) {
      const fee = getFee(angka)
      const sAwal = userData[id].saldo[nama] ?? 0
      let sAkhir = 0

      if (menang) {
        if (huruf === 'lf') {
          sAkhir = sAwal + (angka - fee)
        } else {
          sAkhir = sAwal > 0 ? sAwal + (angka - fee) : angka * 2 - fee
        }
      } else {
        if (huruf === 'lf') {
          sAkhir = sAwal - angka
        } else {
          sAkhir = sAwal - angka
          if (sAwal <= 0) sAkhir = 0
          if (sAkhir < 0) sAkhir = 0
        }
      }

      userData[id].saldo[nama] = sAkhir
    }
  }

  const totalSkor = data[winner].reduce((sum, obj) => sum + obj.angka, 0)
  const totalFee = data[winner].reduce((sum, obj) => sum + getFee(obj.angka), 0)

  jancoData[id] = { n: totalSkor, b: totalFee }
  fs.writeFileSync(jancoFile, JSON.stringify(jancoData, null, 2))
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  if (!gameLog[id]) gameLog[id] = []
  if (gameLog[id].length < 30000) {
    const skorFormatted = toSuperscript(totalSkor)
    const feeFormatted = toSubscript(totalFee)
    gameLog[id].push(`${winner} ${skor} (${skorFormatted}) / ${feeFormatted}`)
    fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))
  }

 await xwyrken.sendMessage(m.chat, { react: { text: '✅', key: m.key }})

   const { performance } = require('perf_hooks');
  const os = require('os');
  const moment = require('moment-timezone');

  const old = performance.now();
  const speed = (performance.now() - old).toFixed(0);
  const uptime = process.uptime();

  require('moment/locale/id');
moment.locale('id');

const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase();

const formatRuntime = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hrs} JAM ${mins} MENIT`;
};

const used = process.memoryUsage();
const ram = (used.heapUsed / 1024 / 1024).toFixed(2);

// ambil jid & nomor pengirim
const jid = m.sender;
const nomor = jid.split('@')[0];

// TEKS AWAL + MENTION
let out = `${lwText}\n\n*LW* @${nomor}\n`;

for (let i = 0; i < gameLog[id].length; i++) {
  let gameText = gameLog[id][i];

  // Hapus fee "/ angka"
  gameText = gameText.replace(/\s*\/\s*\d+/, '');

  // Pisahkan angka & huruf
  gameText = gameText.replace(/(\d+)([A-Za-z])/g, '$1 $2');
  gameText = gameText.replace(/([A-Za-z]+)(\d+)/g, '$1 $2');

  const parts = gameText.trim().split(/\s+/);

  if (parts.length >= 3) {
    const H = parts[0].toUpperCase();
    const X = parts[1];
    const P = parts[parts.length - 1];
    const Y = parts.slice(2, -1).join(" ");

    gameText = Y.length > 0
      ? `${H} ${X} *${P}* *${Y}*`
      : `${H} ${X} *${P}*`;
  }

  out += `*GAME ${i + 1}* : ${gameText}\n`;
}

// SALDO
const semuaNama = Object.entries(userData[id].saldo)

const pemainPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .sort((a, b) => b[1] - a[1])

const maxSaldo = pemainPositif.length
  ? Math.max(...pemainPositif.map(([_, saldo]) => saldo))
  : 0

const positif = pemainPositif.map(([nama, saldo]) => {
  const emoji = saldo === maxSaldo ? ' 🧢' : ''
  return `${nama} ${saldo}${emoji}`
})

const maxNegatif = Math.max(
  0,
  ...semuaNama
    .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
    .map(([_, saldo]) => Math.abs(saldo))
)

const negatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
  .map(([nama, saldo]) => {
    const emoji = Math.abs(saldo) === maxNegatif ? ' 🩲' : ''
    return `${nama} ${saldo}${emoji}`
  })

const totalPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .reduce((a, [, saldo]) => a + saldo, 0)

const totalNegatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .reduce((a, [, saldo]) => a + saldo, 0)

out += `\n*${playerTitle} (${totalPositif})*\n${positif.join('\n') || '(0)'}`

if (negatif.length > 0) {
  out += `\n\n*${lfTitle} (${totalNegatif})*\n${negatif.join('\n')}`
}

// BUTTON
const buttons = [
  {
    buttonId: "back",
    buttonText: { displayText: "BACK" },
    type: 1
  }
];

const sent = await xwyrken.sendMessage(from, {
  text: out,
  footer: "𝐘𝐀𝐍𝐒 𝐁𝐎𝐓",
  buttons,
  headerType: 1,
  mentions: [jid] // 🔥 WAJIB BIAR TAG HIJAU
}, { quoted: m });

// Auto Pin Pesan
try {
  await xwyrken.sendMessage(from, {
    pin: sent.key,
    type: 1,
    time: 604800 // 7 hari
  });
} catch (e) {}

}
break  
case 'saldo': 
case 's': {
if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

const fs = require('fs')
const userFile = './database/userdata.json'
const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
const id = sender

const format = (num) => Number(num).toLocaleString('id-ID')

if (!userData[id] || !userData[id].saldo) {
  return reply('*SALDO PEMAIN*\n(0)')
}

const saldoData = userData[id].saldo || {}
const pernahLF = userData[id].pernahLF || {}

const atmList = []
const pinjolList = []
let totalAtm = 0
let totalPinjol = 0

const sortedSaldo = Object.entries(saldoData)
.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))

for (const [nama, saldo] of sortedSaldo) {
  if (saldo > 0) {
    atmList.push(`${nama.toUpperCase()} ${format(saldo)}`)
    totalAtm += saldo
  } else if (saldo < 0 && pernahLF[nama]) {
    pinjolList.push(`${nama.toUpperCase()} ${format(saldo)}`)
    totalPinjol += saldo
  }
}

const atmText = `*SALDO PEMAIN (${format(totalAtm)})*\n${atmList.join('\n') || '(0)'}`

let result = atmText

if (pinjolList.length > 0) {
  result += `\n\n*SALDO LF (${format(totalPinjol)})*\n${pinjolList.join('\n')}`
}
    
reply(result)
}
break            
case 'wganjil':
case 'wgenap': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const winner = command === 'wganjil' ? 'GANJIL' : 'GENAP'
  const skor = args.join('').toUpperCase()
  if (!skor) return reply('❗Gunakan: *.wganjil skor* atau *.wgenap skor*')
  if (!m.quoted || !m.quoted.text) return reply("‼️ *𝑹𝒆𝒂𝒑𝒍𝒚 𝒍𝒊𝒔𝒕 𝒏𝒚𝒂.*")

  const sent = await xwyrken.sendMessage(from, { text: '*PROSES⏳*' }, { quoted: m })

  const fs = require('fs')
  const path = './all/database'
  const userFile = './database/userdata.json'
  const gameLogFile = `${path}/gamehistory.json`
  const infoFile = `${path}/info.json`
  const jancoFile = `${path}/janco.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}
  const allInfo = fs.existsSync(infoFile) ? JSON.parse(fs.readFileSync(infoFile)) : {}
  const jancoData = fs.existsSync(jancoFile) ? JSON.parse(fs.readFileSync(jancoFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  if (!userData[id]) userData[id] = {}
  userData[id].saldo = userData[id].saldo || {}
  userData[id].pernahLF = userData[id].pernahLF || {}

  const lwText = lwData[id] || '*⁉️ BELUM DI SET MELALUI .setlw*'

  const toSuperscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')
  const toSubscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')

  const lines = m.quoted.text.split('\n')
  let current = ''
  let data = { GANJIL: [], GENAP: [] }

  // Misal format list seperti:
  // ganjil:
  //   nama angka
  // genap:
  //   nama angka
  for (let line of lines) {
    if (/^ganjil\s*:?\s*$/i.test(line)) { current = 'GANJIL'; continue }
    if (/^genap\s*:?\s*$/i.test(line)) { current = 'GENAP'; continue }

    const match = line.trim().match(/^([^\d]+)\s+(\d+)(\w*)$/i)
    if (!match || !current) continue

    let [, nama, angkaStr, huruf] = match
    nama = nama.trim().toUpperCase()
    const angka = parseInt(angkaStr)
    huruf = huruf?.toLowerCase() || ''

    if (huruf === 'lf') {
      userData[id].pernahLF[nama] = true
    }

    data[current].push({ nama, angka, huruf })
  }

  userData[id].backupSaldo = JSON.parse(JSON.stringify(userData[id].saldo))

  const getFee = (n) => {
    if (n <= 9) return 1
    if (n <= 19) return 2
    if (n <= 29) return 3
    if (n <= 39) return 4
    if (n <= 49) return 5
    if (n <= 59) return 6
    if (n <= 69) return 7
    if (n <= 79) return 8
    if (n <= 89) return 9
    if (n <= 99) return 10
    if (n <= 109) return 11
    if (n <= 119) return 12
    if (n <= 129) return 13
    if (n <= 139) return 14
    if (n <= 149) return 15
    if (n <= 159) return 16
    if (n <= 169) return 17
    if (n <= 179) return 18
    if (n <= 189) return 19
    if (n <= 199) return 20
    if (n <= 209) return 21
    if (n <= 219) return 22
    if (n <= 229) return 23
    if (n <= 239) return 24
    if (n <= 249) return 25
    if (n <= 259) return 26
    if (n <= 269) return 27
    if (n <= 279) return 28
    if (n <= 289) return 29
    if (n <= 299) return 30
    return Math.ceil(n / 10)
  }

  for (let team of ['GANJIL', 'GENAP']) {
    const menang = team === winner
    for (let { nama, angka, huruf } of data[team]) {
      const fee = getFee(angka)
      const sAwal = userData[id].saldo[nama] ?? 0
      let sAkhir = 0

      if (menang) {
        if (huruf === 'lf') {
          sAkhir = sAwal + (angka - fee)
        } else {
          sAkhir = sAwal > 0 ? sAwal + (angka - fee) : angka * 2 - fee
        }
      } else {
        if (huruf === 'lf') {
          sAkhir = sAwal - angka
        } else {
          sAkhir = sAwal - angka
          if (sAwal <= 0) sAkhir = 0
          if (sAkhir < 0) sAkhir = 0
        }
      }

      userData[id].saldo[nama] = sAkhir
    }
  }

  const totalSkor = data[winner].reduce((sum, obj) => sum + obj.angka, 0)
  const totalFee = data[winner].reduce((sum, obj) => sum + getFee(obj.angka), 0)

  jancoData[id] = { n: totalSkor, b: totalFee }
  fs.writeFileSync(jancoFile, JSON.stringify(jancoData, null, 2))
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  if (!gameLog[id]) gameLog[id] = []
  if (gameLog[id].length < 30000) {
    const skorFormatted = toSuperscript(totalSkor)
    const feeFormatted = toSubscript(totalFee)
    gameLog[id].push(`${winner} ${skor} (${skorFormatted}) / ${feeFormatted}`)
    fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))
  }

  await new Promise(r => setTimeout(r, 1500))
  await xwyrken.sendMessage(m.chat, { react: { text: `✅`, key: m.key }})
  await new Promise(r => setTimeout(r, 1000))

  const moment = require('moment-timezone')
  require('moment/locale/id')
  moment.locale('id')
  const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase()

  let out = `${lwText}\n\n*${waktu}*\n`
  for (let i = 0; i < gameLog[id].length; i++) {
    out += `GAME ${i + 1} : ${gameLog[id][i]}\n`
  }

  const semuaNama = Object.entries(userData[id].saldo)
  const positif = semuaNama.filter(([_, saldo]) => saldo > 0).map(([nama, saldo]) => `${nama} ${saldo}`)
  const negatif = semuaNama.filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama]).map(([nama, saldo]) => `${nama} ${saldo}`)

  out += `\n*SALDO PEMAIN*\n${positif.join('\n') || '(0)'}\n\n`
  out += `*SALDO LF*\n${negatif.join('\n') || '(0)'}`

  await xwyrken.sendMessage(from, { text: out, edit: sent.key })
}
break
case 'wkanan':
case 'wkiri': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const winner = command === 'wkanan' ? 'KANAN' : 'KIRI'
 const skor = args.join(' ').toUpperCase()
  if (!skor) return reply('❗Gunakan: *.wkanan skor* atau *.wkiri skor*')
  if (!m.quoted || !m.quoted.text) return reply("‼️ *𝑹𝒆𝒂𝒑𝒍𝒚 𝒍𝒊𝒔𝒕 𝒏𝒚𝒂.*")

  const fs = require('fs')
  const path = './all/database'
  const userFile = './database/userdata.json'
  const gameLogFile = `${path}/gamehistory.json`
  const jancoFile = `${path}/janco.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}
  const jancoData = fs.existsSync(jancoFile) ? JSON.parse(fs.readFileSync(jancoFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  if (!userData[id]) userData[id] = {}
  userData[id].saldo = userData[id].saldo || {}
  userData[id].pernahLF = userData[id].pernahLF || {}

  const lwInfo = lwData[id]

const lwText = typeof lwInfo === 'object'
  ? (lwInfo.text || '*⁉️ BELUM DI SET MELALUI .setlw*')
  : (lwInfo || '*⁉️ BELUM DI SET MELALUI .setlw*')

const playerTitle = lwInfo?.playerTitle || 'SALDO PEMAIN'
const lfTitle = lwInfo?.lfTitle || 'SALDO LF'

  const toSuperscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')
  const toSubscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')

  const lines = m.quoted.text.split('\n')
  let current = ''
  let data = { KIRI: [], KANAN: [] }

  // bisa pakai 'kiri:' atau 'k:' dan 'kanan:' atau 'n:'
  for (let line of lines) {
    if (/^(kiri|k)\s*:?\s*$/i.test(line)) { current = 'KIRI'; continue }
    if (/^(kanan|n)\s*:?\s*$/i.test(line)) { current = 'KANAN'; continue }

    const match = line.trim().match(/^([^\d]+)\s+(\d+)\s*(lf)?\s*(.*)$/i)
    if (!match || !current) continue

    let [, nama, angkaStr, huruf] = match
    nama = nama.trim().toUpperCase()
    const angka = parseInt(angkaStr)
    huruf = huruf?.toLowerCase() || ''

    if (huruf === 'lf') {
      userData[id].pernahLF[nama] = true
    }

    data[current].push({ nama, angka, huruf })
  }

  userData[id].backupSaldo = JSON.parse(JSON.stringify(userData[id].saldo))

  const getFee = (n) => {
    if (n <= 9) return 1
    if (n <= 19) return 2
    if (n <= 29) return 3
    if (n <= 39) return 4
    if (n <= 49) return 5
    if (n <= 59) return 6
    if (n <= 69) return 7
    if (n <= 79) return 8
    if (n <= 89) return 9
    if (n <= 99) return 10
    if (n <= 109) return 11
    if (n <= 119) return 12
    if (n <= 129) return 13
    if (n <= 139) return 14
    if (n <= 149) return 15
    if (n <= 159) return 16
    if (n <= 169) return 17
    if (n <= 179) return 18
    if (n <= 189) return 19
    if (n <= 199) return 20
    if (n <= 209) return 21
    if (n <= 219) return 22
    if (n <= 229) return 23
    if (n <= 239) return 24
    if (n <= 249) return 25
    if (n <= 259) return 26
    if (n <= 269) return 27
    if (n <= 279) return 28
    if (n <= 289) return 29
    if (n <= 299) return 30
    return Math.ceil(n / 10)
  }

  for (let team of ['KIRI', 'KANAN']) {
    const menang = team === winner
    for (let { nama, angka, huruf } of data[team]) {
      const fee = getFee(angka)
      const sAwal = userData[id].saldo[nama] ?? 0
      let sAkhir = 0

      if (menang) {
        if (huruf === 'lf') {
          sAkhir = sAwal + (angka - fee)
        } else {
          sAkhir = sAwal > 0 ? sAwal + (angka - fee) : angka * 2 - fee
        }
      } else {
        if (huruf === 'lf') {
          sAkhir = sAwal - angka
        } else {
          sAkhir = sAwal - angka
          if (sAwal <= 0) sAkhir = 0
          if (sAkhir < 0) sAkhir = 0
        }
      }

      userData[id].saldo[nama] = sAkhir
    }
  }

  const totalSkor = data[winner].reduce((sum, obj) => sum + obj.angka, 0)
  const totalFee = data[winner].reduce((sum, obj) => sum + getFee(obj.angka), 0)

  jancoData[id] = { n: totalSkor, b: totalFee }
  fs.writeFileSync(jancoFile, JSON.stringify(jancoData, null, 2))
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  if (!gameLog[id]) gameLog[id] = []
  if (gameLog[id].length < 30000) {
    const skorFormatted = toSuperscript(totalSkor)
    const feeFormatted = toSubscript(totalFee)
    gameLog[id].push(`${winner} ${skor} (${skorFormatted}) / ${feeFormatted}`)
    fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))
  }

  await xwyrken.sendMessage(m.chat, { react: { text: '✅', key: m.key }})

  const moment = require('moment-timezone')
  require('moment/locale/id')
  moment.locale('id')
  const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase()

const used = process.memoryUsage();
const ram = (used.heapUsed / 1024 / 1024).toFixed(2);

// ambil jid & nomor pengirim
const jid = m.sender;
const nomor = jid.split('@')[0];

// TEKS AWAL + MENTION
let out = `${lwText}\n\n*LW* @${nomor}\n`;

for (let i = 0; i < gameLog[id].length; i++) {
  let gameText = gameLog[id][i];

  // Hapus fee "/ angka"
  gameText = gameText.replace(/\s*\/\s*\d+/, '');

  // Pisahkan angka & huruf
  gameText = gameText.replace(/(\d+)([A-Za-z])/g, '$1 $2');
  gameText = gameText.replace(/([A-Za-z]+)(\d+)/g, '$1 $2');

  const parts = gameText.trim().split(/\s+/);

  if (parts.length >= 3) {
    const H = parts[0].toUpperCase();
    const X = parts[1];
    const P = parts[parts.length - 1];
    const Y = parts.slice(2, -1).join(" ");

    gameText = Y.length > 0
  ? `${H} ${X} *${P}* *${Y}*`
  : `${H} ${X} *${P}*`;
  }

  out += `*GAME ${i + 1}* : ${gameText}\n`;
}

// SALDO
const semuaNama = Object.entries(userData[id].saldo)

const pemainPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .sort((a, b) => b[1] - a[1])

const maxSaldo = pemainPositif.length
  ? Math.max(...pemainPositif.map(([_, saldo]) => saldo))
  : 0

const positif = pemainPositif.map(([nama, saldo]) => {
  const emoji = saldo === maxSaldo ? ' 🧢' : ''
  return `${nama} ${saldo}${emoji}`
})

const maxNegatif = Math.max(
  0,
  ...semuaNama
    .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
    .map(([_, saldo]) => Math.abs(saldo))
)

const negatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
  .map(([nama, saldo]) => {
    const emoji = Math.abs(saldo) === maxNegatif ? ' 🩲' : ''
    return `${nama} ${saldo}${emoji}`
  })

const totalPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .reduce((a, [, saldo]) => a + saldo, 0)

const totalNegatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .reduce((a, [, saldo]) => a + saldo, 0)

out += `\n*${playerTitle} (${totalPositif})*\n${positif.join('\n') || '(0)'}`

if (negatif.length > 0) {
  out += `\n\n*${lfTitle} (${totalNegatif})*\n${negatif.join('\n')}`
}

// BUTTON
const buttons = [
  {
    buttonId: "back",
    buttonText: { displayText: "BACK" },
    type: 1
  }
];

const sent = await xwyrken.sendMessage(from, {
  text: out,
  footer: "𝐘𝐀𝐍𝐒 𝐁𝐎𝐓",
  buttons,
  headerType: 1,
  mentions: [jid] // 🔥 WAJIB BIAR TAG HIJAU
}, { quoted: m });

// Auto Pin Pesan
try {
  await xwyrken.sendMessage(from, {
    pin: sent.key,
    type: 1,
    time: 604800 // 7 hari
  });
} catch (e) {}

}
break
            case 'lockperakan': {
  if (!isOwner) return reply('❌ Khusus Owner')

  lockData.wpkWpb = true
  writeFileSync(lockFile, JSON.stringify(lockData, null, 2))

  reply('🔒 Fitur WPK & WPB berhasil dikunci!')
}
break
            case 'unlockperakan': {
  if (!isOwner) return reply('❌ Khusus Owner')

  lockData.wpkWpb = false
  writeFileSync(lockFile, JSON.stringify(lockData, null, 2))

  reply('🔓 Fitur WPK & WPB berhasil dibuka!')
}
break
case 'wpb':
case 'wpk': {
  
   if (lockData.wpkWpb) {
  return reply('🔒 Fitur ini dikunci oleh Owner!')
}
    
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const winner = command === 'wpb' ? 'B' : 'K'
const skor = args.join(' ').toUpperCase()
  if (!skor) return reply('❗ Gunakan: *.wpb skor* atau *.wpk skor*')
  if (!m.quoted || !m.quoted.text) return reply("‼️ *𝑹𝒆𝒂𝒑𝒍𝒚 𝒍𝒊𝒔𝒕 𝒏𝒚𝒂.*")

  const fs = require('fs')
  const formatRibuan = (n) => {
  return Number(n).toLocaleString('id-ID')
}
  const path = './all/database'
  const userFile = './database/userdata.json'
  const gameLogFile = `${path}/gamehistory.json`
  const infoFile = `${path}/info.json`
  const jancoFile = `${path}/janco.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}
  const allInfo = fs.existsSync(infoFile) ? JSON.parse(fs.readFileSync(infoFile)) : {}
  const jancoData = fs.existsSync(jancoFile) ? JSON.parse(fs.readFileSync(jancoFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
  if (!userData[id]) userData[id] = {}
  userData[id].saldo = userData[id].saldo || {}
  userData[id].pernahLF = userData[id].pernahLF || {}

  const lwInfo = lwData[id]

const lwText = typeof lwInfo === 'object'
  ? (lwInfo.text || '*⁉️ BELUM DI SET MELALUI .setlw*')
  : (lwInfo || '*⁉️ BELUM DI SET MELALUI .setlw*')

const playerTitle = lwInfo?.playerTitle || 'SALDO PEMAIN'
const lfTitle = lwInfo?.lfTitle || 'SALDO LF'

  const toSuperscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')
  const toSubscript = (n) => String(n).split('').map(d => '0123456789'['0123456789'.indexOf(d)]).join('')

  const lines = m.quoted.text.split('\n')
  let current = ''
  let data = { B: [], K: [] }

  for (let line of lines) {
    if (/^(b|besar)\s*:?\s*$/i.test(line)) { 
  current = 'B'
  continue 
}

if (/^(k|kecil)\s*:?\s*$/i.test(line)) { 
  current = 'K'
  continue 
}

    const match = line.trim().match(/^([^\d]+)\s+(\d+)\s*(lf)?\s*(.*)$/i)
    if (!match || !current) continue

    let [, nama, angkaStr, huruf] = match
    nama = nama.trim().toUpperCase()
    const angka = parseInt(angkaStr)
    huruf = huruf?.toLowerCase() || ''

    if (huruf === 'lf') {
      userData[id].pernahLF[nama] = true
    }

    data[current].push({ nama, angka, huruf })
  }

  userData[id].backupSaldo = JSON.parse(JSON.stringify(userData[id].saldo))

  const getFee = (n) => {
  if (n >= 100000) return 11000 + Math.floor((n - 100000) / 100000) * 10000
  if (n >= 90000) return 10000
  if (n >= 80000) return 9000
  if (n >= 70000) return 8000
  if (n >= 60000) return 7000
  if (n >= 50000) return 6000
  if (n >= 40000) return 5000
  if (n >= 30000) return 4000
  if (n >= 20000) return 3000
  if (n >= 10000) return 2000
  if (n >= 2000) return 1000
  if (n >= 1000) return 500
  if (n >= 901) return 400
  if (n >= 801) return 350
  if (n >= 701) return 300
  if (n >= 601) return 250
  if (n >= 501) return 200
  if (n >= 401) return 150
  if (n >= 301) return 120
  if (n >= 201) return 100
  if (n >= 100) return 50
  return 0
  return 0
}

  for (let team of ['B', 'K']) {
    const menang = team === winner
    for (let { nama, angka, huruf } of data[team]) {
      const fee = getFee(angka)
      const sAwal = userData[id].saldo[nama] ?? 0
      let sAkhir = 0

      if (menang) {
        if (huruf === 'lf') {
          sAkhir = sAwal + (angka - fee)
        } else {
          sAkhir = sAwal > 0 ? sAwal + (angka - fee) : angka * 2 - fee
        }
      } else {
        if (huruf === 'lf') {
          sAkhir = sAwal - angka
        } else {
          sAkhir = sAwal - angka
          if (sAwal <= 0) sAkhir = 0
          if (sAkhir < 0) sAkhir = 0
        }
      }

      userData[id].saldo[nama] = sAkhir
    }
  }

  const totalSkor = data[winner].reduce((sum, obj) => sum + obj.angka, 0)
  const totalFee = data[winner].reduce((sum, obj) => sum + getFee(obj.angka), 0)

  jancoData[id] = { n: totalSkor, b: totalFee }
  fs.writeFileSync(jancoFile, JSON.stringify(jancoData, null, 2))
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  if (!gameLog[id]) gameLog[id] = []
  if (gameLog[id].length < 200) {
    const skorFormatted = toSuperscript(totalSkor)
    const feeFormatted = toSubscript(totalFee)
    gameLog[id].push(`${winner} ${skor}    ${skorFormatted}/${feeFormatted}`)
    fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))
  }

  await xwyrken.sendMessage(m.chat, { react: { text: '✅', key: m.key }})

  const { performance } = require('perf_hooks');
  const os = require('os');
  const moment = require('moment-timezone');

  const old = performance.now();
  const speed = (performance.now() - old).toFixed(0);
  const uptime = process.uptime();

  require('moment/locale/id');
moment.locale('id');

const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase();

const formatRuntime = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hrs} JAM ${mins} MENIT`;
};
    
const used = process.memoryUsage();
const ram = (used.heapUsed / 1024 / 1024).toFixed(2);

// ambil jid & nomor pengirim
const jid = m.sender;
const nomor = jid.split('@')[0];

// TEKS AWAL + MENTION
let out = `${lwText}\n\n*LW* @${nomor}\n`;

for (let i = 0; i < gameLog[id].length; i++) {
  let gameText = gameLog[id][i];

  // Hapus fee "/ angka"
  gameText = gameText.replace(/\s*\/\s*\d+/, '');

  // Pisahkan angka & huruf
  gameText = gameText.replace(/(\d+)([A-Za-z])/g, '$1 $2');
  gameText = gameText.replace(/([A-Za-z]+)(\d+)/g, '$1 $2');

  const parts = gameText.trim().split(/\s+/);

  if (parts.length >= 3) {
    const H = parts[0].toUpperCase();
    const X = parts[1];
    const P = parts[parts.length - 1];
    const Y = parts.slice(2, -1).join(" ");

     gameText = Y.length > 0
  ? `${H} ${X} *(${formatRibuan(P)})* *${Y}*`
  : `${H} ${X} *(${formatRibuan(P)})*`;
  }

  out += `*GAME ${i + 1}* : ${gameText}\n`;
}

// SALDO
const semuaNama = Object.entries(userData[id].saldo)

const pemainPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .sort((a, b) => b[1] - a[1])

const maxSaldo = pemainPositif.length
  ? Math.max(...pemainPositif.map(([_, saldo]) => saldo))
  : 0

const bulatSaldo = (saldo) => {
  if (saldo < 1000) return saldo
  return Math.floor(saldo / 100) * 100
}

const positif = pemainPositif.map(([nama, saldo]) => {
  const emoji = saldo === maxSaldo ? ' 🧢' : ''
  return `${nama} ${formatRibuan(bulatSaldo(saldo))}${emoji}`
})

const maxNegatif = Math.max(
  0,
  ...semuaNama
    .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
    .map(([_, saldo]) => Math.abs(saldo))
)

const negatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
  .map(([nama, saldo]) => {
    const emoji = Math.abs(saldo) === maxNegatif ? ' 🩲' : ''
    return `${nama} ${formatRibuan(saldo)}${emoji}`
  })

const totalPositif = semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .reduce((a, [, saldo]) => a + saldo, 0)

const totalNegatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .reduce((a, [, saldo]) => a + saldo, 0)

out += `\n*${playerTitle} (${formatRibuan(totalPositif)})*\n${positif.join('\n') || '(0)'}`

if (negatif.length > 0) {
  out += `\n\n*${lfTitle} (${formatRibuan(totalNegatif)})*\n${negatif.join('\n')}`
}
    
 // BUTTON
const buttons = [
  {
    buttonId: "back",
    buttonText: { displayText: "BACK" },
    type: 1
  }
];

const sent = await xwyrken.sendMessage(from, {
  text: out,
  footer: "𝐘𝐀𝐍𝐒 𝐁𝐎𝐓",
  buttons,
  headerType: 1,
  mentions: [jid] // 🔥 WAJIB BIAR TAG HIJAU
}, { quoted: m });

// Auto Pin Pesan
try {
  await xwyrken.sendMessage(from, {
    pin: sent.key,
    type: 1,
    time: 604800 // 7 hari
  });
} catch (e) {}

}
break         
            case 'edit': {
if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})            
            
  const fs = require('fs')
  const userFile = './database/userdata.json'
  const userData = fs.existsSync(userFile)
    ? JSON.parse(fs.readFileSync(userFile))
    : {}

  const id = sender

  if (!args[0] || !args[1]) {
    return reply('*Contoh :* .edit YANS 100')
  }

  const nama = args[0].toUpperCase()
  const jumlah = parseInt(args[1])

  if (isNaN(jumlah)) {
    return reply('Jumlah harus angka!')
  }

  // buat user kalau belum ada
  if (!userData[id]) {
    userData[id] = {
      saldo: {},
      pernahLF: {},
      backupSaldo: {}
    }
  }

  // pastikan object ada
  if (!userData[id].saldo) userData[id].saldo = {}
  if (!userData[id].pernahLF) userData[id].pernahLF = {}
  if (!userData[id].backupSaldo) userData[id].backupSaldo = {}

  // ✅ ambil saldo sebelum
  const saldoBefore = userData[id].saldo[nama] || 0

  // ✅ set saldo baru (replace)
  const saldoAfter = jumlah
  userData[id].saldo[nama] = saldoAfter

  // masuk ke pernahLF
  userData[id].pernahLF[nama] = true

  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  reply(`*三⟢ Edit Success*
𐙚 Nick : ${nama}
𐙚 Before : ${saldoBefore}
𐙚 Saldo New : ${saldoAfter}`)
}
break
case 'geser': {
if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

const [dariRaw, jumlahStr, keRaw] = args
if (!dariRaw || !jumlahStr || !keRaw) return reply('❗Format: .geser YANS 100 TAPIM')

const dari = dariRaw.trim().toUpperCase()
const ke = keRaw.trim().toUpperCase()
const jumlah = parseInt(jumlahStr)

if (isNaN(jumlah) || jumlah <= 0) return reply('*❌ Jumlah tidak valid*')

const userFile = './database/userdata.json'
const fs = require('fs')
const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
const id = sender

if (!userData[id]) userData[id] = {}
if (!userData[id].saldo) userData[id].saldo = {}

const saldoPengirim = userData[id].saldo[dari] || 0
if (saldoPengirim < jumlah) return reply(`❌ Saldo *${dari}* tidak cukup`)

userData[id].saldo[dari] -= jumlah
userData[id].saldo[ke] = (userData[id].saldo[ke] || 0) + jumlah

fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

const saldoPenerima = userData[id].saldo[ke]
const saldoAkhirPengirim = userData[id].saldo[dari]

const hasil = `*三⟢ Transfer Success*
𐙚 Pengirim : ${dari} (${saldoAkhirPengirim})
𐙚 Penerima : ${ke} (${saldoPenerima})
Sisa ${dari} ${saldoAkhirPengirim}
Saldo ${ke} ${saldoPenerima}`


reply(hasil)
}
break
case 'join': {
  if (sender !== '6281977476095@s.whatsapp.net') return reply('❌ Khusus owner.')

  if (!args[0]) return reply('⚠️ Kirim link undangan grup!\nContoh: *.masuk https://chat.whatsapp.com/xxxx*')

  const link = args[0]
  const match = link.match(/chat\.whatsapp\.com\/([0-9A-Za-z]{20,24})/)
  if (!match) return reply('⚠️ Link undangan tidak valid.')

  const idgb = match[1]  // <== INI dia "idgb" yang kamu maksud

  await xwyrken.groupAcceptInvite(idgb)
  reply('*✅ Bot berhasil masuk ke grup*')
}
   break
case 'profit':
case 'hasil': {
if (!isPremium) return xwyrken.sendMessage(m.chat, {
react: { text: `❌`, key: m.key }
})

const fs = require('fs')

const gameFile = './all/database/gamehistory.json'
const gameData = fs.existsSync(gameFile)
? JSON.parse(fs.readFileSync(gameFile))
: {}

const games = gameData[sender] || []

if (games.length === 0) {
return m.reply('❌ Belum ada data game')
}

const feeList = []
let totalFee = 0

for (let game of games) {
const match = game.match(/\/\s*(\d+)/)

if (match) {
const fee = parseInt(match[1])

if (!isNaN(fee)) {
feeList.push(fee)
totalFee += fee
}
}
}

if (feeList.length === 0) {
return m.reply('❌ Belum ada data fee')
}


const date = new Date()

const tanggal = date.toLocaleDateString('id-ID', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta'
}).toUpperCase()

const jam = date.toLocaleTimeString('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Jakarta',
  hour12: false
})

let output = `˗ˏˋ *HASIL PENDAPATAN* ˎˊ˗\n\n`
output += `*Tanggal* : ${tanggal}\n`
output += `*Pukul* : ${jam} WIB\n`
output += `─────────୨ৎ─────────\n`
output += `*FEE* : ${feeList.join(' + ')}\n`
output += `*TOTAL FEE* : ${totalFee}\n`
output += `─────────୨ৎ─────────`

await xwyrken.sendMessage(m.chat, {
  text: output
}, { quoted: m })

}
break
case 'out': {
  const allowedOwner = '6281977476095@s.whatsapp.net'
  if (sender !== allowedOwner) return reply('❌ Khusus owner.')

  if (isGroup) return reply('⚠️ Hanya bisa dijalankan di private chat.')

  const idgrup = args[0]
  if (!idgrup || !idgrup.endsWith('@g.us')) {
    return reply('⚠️ Format salah!\nContoh: *.out 1203xxxxx@g.us*')
  }

  try {
    await xwyrken.groupLeave(idgrup)
    reply(`✅ Berhasil keluar dari grup:\n${idgrup}`)
  } catch (e) {
    reply('❌ Gagal keluar dari grup. Mungkin ID grup salah atau bot bukan member.')
  }
}
break
      case 'reset': 
          case 'cl': 
          case 'clear': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const fs = require('fs')
  const userFile = './database/userdata.json'
  const gameLogFile = './all/database/gamehistory.json'

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameLog = fs.existsSync(gameLogFile) ? JSON.parse(fs.readFileSync(gameLogFile)) : {}

  // Hapus semua data dari user
  delete userData[sender]
  delete gameLog[sender]

  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))
  fs.writeFileSync(gameLogFile, JSON.stringify(gameLog, null, 2))

  await xwyrken.sendMessage(from, {
  text: '*三⟢ Reset Successful*\n𐙚︎ History game dihapus\n𐙚 Saldo pemain dihapus'
}, {
  quoted: m
})
}
break
    case 'open': 
    case 'buka': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!isGroup) return
   
  const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')      

  const groupMetadata = await xwyrken.groupMetadata(from)
  const botNumber = xwyrken.user.id.split(':')[0] + '@s.whatsapp.net'
  const isBotAdmin = groupMetadata.participants.find(p => p.jid === botNumber)?.admin

  if (!isBotAdmin) return
  await xwyrken.groupSettingUpdate(from, 'not_announcement')
  await xwyrken.sendMessage(from, { react: { text: '🔓', key: m.key } })
}
break
case 'depo': 
case 'dp': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const nama = args[0]?.toUpperCase()
  const jumlah = parseInt(args[1])

  if (!nama || isNaN(jumlah) || jumlah <= 0) {
    return reply('❗Format .depo YANS 120')
  }

  const userFile = './database/userdata.json'
  const fs = require('fs')
  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const id = sender

  if (!userData[id]) userData[id] = {}
  if (!userData[id].saldo) userData[id].saldo = {}

  // saldo sebelum
  const saldoBefore = userData[id].saldo[nama] || 0

  // saldo baru
  const saldoAfter = saldoBefore + jumlah

  // simpan
  userData[id].saldo[nama] = saldoAfter
  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  const pesan = `
*三⟢ Deposit Successful*
𐙚 Pemain : ${nama}
𐙚 Deposit : ${jumlah}
𐙚 Before : ${saldoBefore}
𐙚 Saldo New : ${saldoAfter}
`.trim();

  await xwyrken.sendMessage(from, { 
    text: pesan 
  }, { 
    quoted: m 
  })
}
break
case 'geseran': {
if (!isGroup) return reply('❗ Khusus grup')    
if (!isPremium) return reply('❌ Premium only')

    const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')    

const args = m.text.trim().split(' ').slice(1)

const target = parseInt(args[0])
const nominal = parseInt(args[1])

if (isNaN(target) || isNaN(nominal)) {
return reply('*Format :*\n.geseran {BRP ORANG} {JUMLAH BET}\n\n*Contoh :*\n.geseran 10 2\n\n*NOTE : JIKA INGIN MENGHENTIKAN GESERAN KETIK .stopgeseran*')
}

global.geseran = global.geseran || {}

if (global.geseran[m.chat]) {
return reply('⚠️ *Masih ada sesi geseran yang berlangsung*')
}

const fs = require('fs')

const logFile = `./database/geseran_${m.chat.replace(/[@.]/g, '_')}.json`

global.geseran[m.chat] = {
owner: sender,
target,
nominal,
logFile,
data: []
}

await xwyrken.groupSettingUpdate(
m.chat,
'not_announcement'
)

await xwyrken.sendMessage(m.chat, {
text:
`『 ✦ 𝐆𝐄𝐒𝐄𝐑𝐀𝐍 𝐃𝐈𝐌𝐔𝐋𝐀𝐈 ✦ 』

╭─────────────
│ 💸 Nominal : ${nominal}
│ 👥 Slot    : ${target}
╰─────────────

*NOTE : JIKA INGIN MENGHENTIKAN GESERAN KETIK .stopgeseran*

🔢 *SEBUT NICK 1X*`
})

break
}
case 'stopgeseran': {
console.log('STOP GESERAN TERPANGGIL')

if (!isGroup) return reply('❗ Khusus grup')
if (!isPremium) return reply('❌ Premium only')
    
const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')

if (!global.geseran || !global.geseran[m.chat]) {
return reply('❌ Tidak ada sesi geseran yang sedang berjalan.')
}

const sesi = global.geseran[m.chat]

// Hanya pembuat sesi atau owner bot
if (sender !== sesi.owner && !isCreator) {
return reply('❌ Hanya pembuat sesi atau owner bot yang dapat menghentikan sesi.')
}

try {
await xwyrken.groupSettingUpdate(
m.chat,
'announcement'
)
} catch (e) {}

let hasil =
`三⟢ *Geseran Dihentikan*\n\n` +
`👥 *Target* : ${sesi.target}\n` +
`💰 *Saldo* : ${sesi.nominal}\n\n`

if (sesi.data.length > 0) {
for (const d of sesi.data) {
hasil +=
`𐙚 *${d.text}* ${sesi.nominal} @${d.jid.split('@')[0]}\n`
}
} else {
hasil += '_Belum ada pemain yang masuk_'
}

await xwyrken.sendMessage(m.chat, {
text: hasil,
mentions: sesi.data.map(v => v.jid)
})

delete global.geseran[m.chat]

}
break            
case 'copy': 
case 'ss': {
if (!isPremium) return reply("❌ Khusus premium")

if (!m.quoted) return reply("❗Reply list pemain\n\nContoh:\nYANS 10\nHZ 20\nKOMONG 10")

const fs = require('fs')
const userFile = './database/userdata.json'

let userData = fs.existsSync(userFile)
? JSON.parse(fs.readFileSync(userFile))
: {}

const id = sender

if (!userData[id]) userData[id] = {}
if (!userData[id].saldo) userData[id].saldo = {}

let teks = m.quoted.text
let lines = teks.split('\n')

let hasil = `*三⟢ Deposit Successful*\n\n`

let totalDepo = 0
let totalPemain = 0

lines.forEach(line => {

let [nama, jumlah] = line.trim().split(/\s+/)

if (!nama || !jumlah) return

nama = nama.toUpperCase()
jumlah = parseInt(jumlah)

if (isNaN(jumlah)) return

userData[id].saldo[nama] = (userData[id].saldo[nama] || 0) + jumlah

hasil += `𐙚︎ ${nama} +${jumlah}\n`

totalDepo += jumlah
totalPemain++

})

hasil += `\n👥 *Total Pemain : ${totalPemain}*`
hasil += `\n💰 *Total Depo : ${totalDepo}*`

fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

await xwyrken.sendMessage(m.chat,{
text: hasil
},{quoted:m})

}
break
    case 'close': 
    case 'tutup': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!isGroup) return
const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')        

  const groupMetadata = await xwyrken.groupMetadata(from)
  const botNumber = xwyrken.user.id.split(':')[0] + '@s.whatsapp.net'
  const isBotAdmin = groupMetadata.participants.find(p => p.jid === botNumber)?.admin

  if (!isBotAdmin) return
  await xwyrken.groupSettingUpdate(from, 'announcement')
  await xwyrken.sendMessage(from, { react: { text: '🔒', key: m.key } })
}
break
case 'infobot': {
  if (!isOwner) return m.reply('❌ Khusus owner!')

  let teks = `📢 *PENGUMUMAN RESMI*

Halo semuanya!
Bot sudah kembali aktif dan bisa digunakan seperti biasa ✅

Buat yang ingin menyewa bot, tekan tombol di bawah ya 👇

— Developer Yans`

  await xwyrken.sendMessage(m.chat, {
    text: teks,
    footer: 'Yans Developer',
    buttons: [
      {
        buttonId: 'sewa',
        buttonText: { displayText: 'Sewa Bot Yans' },
        type: 1
      }
    ],
    headerType: 1
  }, { quoted: m })
}
break
case 'bp': {
  if (!isOwner) return m.reply('Khusus owner!')

  const fs = require('fs')

  const pathPrem = './all/database/premium.json'
  const pathExp = './all/database/premexpire.json'

  if (!fs.existsSync(pathPrem) || !fs.existsSync(pathExp)) {
    return m.reply('❌ File premium tidak ditemukan!')
  }

  const premium = JSON.parse(fs.readFileSync(pathPrem))
  const expire = JSON.parse(fs.readFileSync(pathExp))

  const tanggal = new Date().toLocaleDateString('id-ID').replace(/\//g, '-')

  const file1 = `backup-premium-${tanggal}.json`
  const file2 = `backup-expire-${tanggal}.json`

  fs.writeFileSync(file1, JSON.stringify(premium, null, 2))
  fs.writeFileSync(file2, JSON.stringify(expire, null, 2))

  await xwyrken.sendMessage(m.chat, {
    text: `✅ *BACKUP PREMIUM BERHASIL*\n\n👥 User ${premium.length}\n⏳ Expire ${Object.keys(expire).length}`
  }, { quoted: m })

  await xwyrken.sendMessage(m.chat, {
    document: fs.readFileSync(file1),
    fileName: file1,
    mimetype: 'application/json'
  }, { quoted: m })

  await xwyrken.sendMessage(m.chat, {
    document: fs.readFileSync(file2),
    fileName: file2,
    mimetype: 'application/json'
  }, { quoted: m })

}
break

    case 'addprem': 
    case 'p': {
  const allowedOwner = '6287890308091@s.whatsapp.net' // ganti nomor owner kamu
  if (sender !== allowedOwner) return reply('❌ Hanya owner yang bisa menambahkan premium')

  let target

// Reply pesan
if (m.quoted) {
  target = m.quoted.sender

// Tag/Mention
} else if (m.mentionedJid?.length) {
  target = m.mentionedJid[0]

// Nomor manual
} else if (args[0]) {
  const number = args[0].replace(/[^0-9]/g, '')
  target = number + '@s.whatsapp.net'

} else {
  return reply(
    '⚠️ Format salah!\n\n' +
    '• Reply pesan user + .addprem 7d\n' +
    '• .addprem @tag 7d\n' +
    '• .addprem 628xxx 7d'
  )
}    

  // durasi (opsional)
  let duration
if (m.quoted) {
  duration = args[0] || '30d'
} else {
  duration = args[1] || '30d'
} // default 30 hari
  let timeMs = 0
  if (/^\d+d$/i.test(duration)) {
    timeMs = parseInt(duration) * 24 * 60 * 60 * 1000
  } else if (/^\d+h$/i.test(duration)) {
    timeMs = parseInt(duration) * 60 * 60 * 1000
  } else {
    return reply('⚠️ Format durasi salah!\nContoh: 1d (1 hari), 7d (7 hari), 12h (12 jam)')
  }

  // simpan ke premium
  if (!prem.includes(target)) {
    prem.push(target)
    fs.writeFileSync(premFile, JSON.stringify(prem, null, 2))
  }

  // simpan expired
  expireDB[target] = Date.now() + timeMs
  fs.writeFileSync(expireFile, JSON.stringify(expireDB, null, 2))

  reply(`*三⟢ Succes Add Premium*\n𐙚︎ User : ${target.split('@')[0]}\n𐙚 Expired : ${duration}.`, { mentions: [target] })
}
break

case 'sewa':
case 'beliprem': {
    const target = m.sender;

    if (!global.activeOrders) global.activeOrders = {};
    if (global.activeOrders[target]) {
        const order = global.activeOrders[target];
        const waktu = new Date(order.expiresAt).toLocaleTimeString('id-ID', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
        return reply(`⚠️ Kamu masih punya transaksi aktif. Coba lagi setelah ${waktu} WIB.`);
    }

    const duration = (args[0] || "").toLowerCase();
    
    let harga = 0, timeMs = 0, labelDurasi = "";

    if (duration === '2jam') { harga = 1800; timeMs = 2 * 60 * 60 * 1000; labelDurasi = "2 JAM"; }
    else if (duration === '12jam') { harga = 2000; timeMs = 12 * 60 * 60 * 1000; labelDurasi = "12 JAM"; }
    else if (duration === '1d') { harga = 2300; timeMs = 1 * 24 * 60 * 60 * 1000; labelDurasi = "1 HARI"; }
    else if (duration === '3d') { harga = 5000; timeMs = 3 * 24 * 60 * 60 * 1000; labelDurasi = "3 HARI"; }
    else if (duration === '7d') { harga = 10300; timeMs = 7 * 24 * 60 * 60 * 1000; labelDurasi = "7 HARI"; }
    else if (duration === '14d') { harga = 15300; timeMs = 14 * 24 * 60 * 60 * 1000; labelDurasi = "14 HARI"; }
    else if (duration === '30d') { harga = 20300; timeMs = 30 * 24 * 60 * 60 * 1000; labelDurasi = "30 HARI"; }
    else if (duration === 'permanen' || duration === 'perm') { harga = 25300; timeMs = 999 * 365 * 24 * 60 * 60 * 1000; labelDurasi = "PERMANEN"; }
    else {
        return reply(`*SEWA BOT YANS*
- 2 JAM : 1.500
- 12 JAM : 1.800
- 1 HARI : 2.000
- 3 HARI : 5.000
- 7 HARI : 10.000
- 14 HARI : 15.000 
- 30 HARI : 20.000 
- PERMANEN : 25.000

*CONTOH PEMBAYARAN OTOMATIS*
.sewa 2jam
.sewa 12jam
.sewa 1d
.sewa 3d
.sewa 7d
.sewa 14d
.sewa 30d
.sewa permanen
⚠️ *NOTE : Jika sudah tf,bot langsung add premium.*

*Link GB Bot :*
https://chat.whatsapp.com/JbXxgyxtuZUJoXmlS1HXYL?s=cl&p=i&mlu=4&ilr=4&iam=2

𝐁𝐞𝐥𝐢 𝐒𝐂 𝐛𝐨𝐭 𝐜𝐡𝐚𝐭 𝐨𝐰𝐧𝐞𝐫 (𝐘𝐚𝐧𝐬)`);
    }

    try {
    const uniqueCode = Math.floor(Math.random() * 70) + 1;
    const finalAmount = harga + uniqueCode;

    const shopeeRes = await fetch('http://node68.lunes.host:3084/create-qris', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-API-Key': 'shopee-secret-key-2026'
        },
        body: JSON.stringify({ amount: finalAmount })
    });
    
    const shopeeData = await shopeeRes.json();
    
    if (!shopeeData.success) {
        return reply('❌ Gagal generate QRIS. Coba lagi nanti.');
    }

const qrUrl = shopeeData.data.qris_url.replace(
    /https?:\/\/(localhost|127\.0\.0\.1):4005/,
    'http://node68.lunes.host:3084'
);

        const startTime = Math.floor(Date.now() / 1000);
        const expiresAt = Date.now() + (5 * 60 * 1000); // 5 menit

        const qrImageRes = await fetch(qrUrl);
        const qrImageBuffer = Buffer.from(await qrImageRes.arrayBuffer());

        const caption = `╭─── ⋆ 𝗣𝗘𝗠𝗕𝗔𝗬𝗔𝗥𝗔𝗡 ⋆ ───
│ 👤 *Pembeli :* @${target.split('@')[0]}
│ ⏳ *Durasi :* ${labelDurasi}
│ 💰 *Nominal :* Rp${harga.toLocaleString('id-ID')}
│ 🎲 *Kode Unik :* +${uniqueCode}
│ 💵 *Total :* *Rp${finalAmount.toLocaleString('id-ID')}*
╰───────────────────
⏱️ *BATAS PEMBAYARAN 5 MENIT*

Pembayaran yang berhasil akan diproses otomatis dan premium langsung aktif.

Ketik *.batalsewa* untuk membatalkan.`;

        const qrMessage = await xwyrken.sendMessage(m.chat, {
            image: qrImageBuffer,
            caption: caption,
            mentions: [target]
        });

        global.activeOrders[target] = {
            id: qrUrl.split('/').pop(),
            user: target,
            finalAmount: finalAmount,
            startTime: startTime,
            expiresAt: expiresAt,
            cancelled: false,
            qrMessageKey: qrMessage.key,
            qrChatId: m.chat,
            userMessageKey: m.key,
            userChatId: m.chat
        };

        let pollInterval = 15000;
        const maxInterval = 30000;
        let stopped = false;

        const checkPayment = async () => {
            if (stopped) return;
            if (!global.activeOrders[target] || global.activeOrders[target].cancelled) {
                stopped = true;
                if (global.activeOrders[target] && global.activeOrders[target].cancelled) {
                    delete global.activeOrders[target];
                }
                return;
            }
            
            try {
                const checkRes = await fetch('http://node68.lunes.host:3084/check-payment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-API-Key': 'shopee-secret-key-2026'
                    },
                    body: JSON.stringify({
                        amount: finalAmount,
                        startTime: startTime
                    })
                });
                
                const checkData = await checkRes.json();
                console.log(`🔍 Cek ${finalAmount}:`, checkData);

                if (checkData.paid) {
                    stopped = true;

                    const currentOrder = global.activeOrders[target];

                    if (currentOrder?.qrMessageKey && currentOrder?.qrChatId) {
                        try {
                            await xwyrken.sendMessage(currentOrder.qrChatId, {
                                delete: currentOrder.qrMessageKey
                            });
                        } catch (e) {
                            console.error('Gagal hapus QRIS:', e.message);
                        }
                    }

                    delete global.activeOrders[target];

                    let listPrem = JSON.parse(fs.readFileSync('./all/database/premium.json'));
                    if (!listPrem.includes(target)) {
                        listPrem.push(target);
                        fs.writeFileSync('./all/database/premium.json', JSON.stringify(listPrem, null, 2));
                    }

                    let expireData = JSON.parse(fs.readFileSync('./all/database/premexpire.json'));
                    expireData[target] = Date.now() + timeMs;
                    fs.writeFileSync('./all/database/premexpire.json', JSON.stringify(expireData, null, 2));

                    return xwyrken.sendMessage(currentOrder?.qrChatId || m.chat, { 
                        text: `✅ *PEMBAYARAN BERHASIL*\n\n👤 *User* @${target.split('@')[0]}\n⌛ *Aktif Selama* ${labelDurasi}\n💰 *Total* Rp${finalAmount.toLocaleString('id-ID')}\n\n*Akun PREMIUM aktif 🎉*\n*Ketik .cek untuk melihat status*\n\n⚠️ *INGIN MEMASUKKAN BOT DI GB?SEND LINK GB KE PM WA BOT*`,
                        mentions: [target]
                    });
                }
            } catch (e) {
                console.error('Polling error:', e.message);
            }

            if (Date.now() >= expiresAt) {
                stopped = true;

                const currentOrder = global.activeOrders[target];

                if (currentOrder?.qrMessageKey && currentOrder?.qrChatId) {
                    try {
                        await xwyrken.sendMessage(currentOrder.qrChatId, {
                            delete: currentOrder.qrMessageKey
                        });
                    } catch (e) {
                        console.error('Gagal hapus QRIS:', e.message);
                    }
                }

                const userQuoted = currentOrder?.userMessageKey
                    ? { quoted: { key: currentOrder.userMessageKey, message: {} } }
                    : {};

                delete global.activeOrders[target];

                return xwyrken.sendMessage(currentOrder?.qrChatId || m.chat, {
                    text: `❌ *WAKTU HABIS*\nPembayaran sewa untuk @${target.split('@')[0]} telah kadaluarsa.`,
                    mentions: [target]
                }, userQuoted);
            }

            pollInterval = Math.min(pollInterval + 5000, maxInterval);
            if (!stopped) setTimeout(checkPayment, pollInterval);
        };

        setTimeout(checkPayment, pollInterval);

    } catch (err) {
        console.error("Error Sewa:", err);
        if (global.activeOrders[target]) delete global.activeOrders[target];
        reply('❌ Terjadi kesalahan pada sistem.');
    }
}
break;

case 'batalsewa':
case 'batals': {
    const targetBatal = m.sender;

    if (!global.activeOrders || !global.activeOrders[targetBatal]) {
        return reply('❌ Kamu tidak punya transaksi aktif.');
    }

    const order = global.activeOrders[targetBatal];

    if (order.qrMessageKey && order.qrChatId) {
        try {
            await xwyrken.sendMessage(order.qrChatId, {
                delete: order.qrMessageKey
            });
        } catch (e) {
            console.error('Gagal hapus QRIS:', e.message);
        }
    }

    order.cancelled = true;

    return reply(`✅ *TRANSAKSI DIBATALKAN*\n\n👤 User: @${targetBatal.split('@')[0]}\n💰 Nominal: Rp${order.finalAmount.toLocaleString('id-ID')}\n\n_Silakan buat transaksi baru dengan .sewa_`, { mentions: [targetBatal] });
}
break;

case 'delprem': {
  const allowedOwner = '6287890308091@s.whatsapp.net'
  if (sender !== allowedOwner) return reply('❌ Hanya owner yang bisa menghapus premium.')

  let target

// Reply pesan
if (m.quoted) {
  target = m.quoted.sender

// Tag user
} else if (m.mentionedJid?.length) {
  target = m.mentionedJid[0]

// Nomor manual
} else if (args[0]) {
  const number = args[0].replace(/[^0-9]/g, '')
  target = number + '@s.whatsapp.net'

} else {
  return reply(
    '⚠️ Format salah!\n\n' +
    '• Reply pesan user + .delprem\n' +
    '• .delprem @tag\n' +
    '• .delprem 628xxx'
  )
}

  if (!prem.includes(target)) return reply('⚠️ Nomor belum terdaftar premium.')  

  const idx = prem.indexOf(target)  
  if (idx !== -1) prem.splice(idx, 1)  
  delete expireDB[target]

  fs.writeFileSync(premFile, JSON.stringify(prem, null, 2))  
  fs.writeFileSync(expireFile, JSON.stringify(expireDB, null, 2))  

  reply(`✅ Berhasil menghapus @${target.split('@')[0]} dari premium.`, { mentions: [target] })  
}
break
case 'exp':
case 'cek': {
let cekNomor = args[0] || sender
cekNomor = cekNomor.replace(/\D/g, '')
const jidFormat = cekNomor + '@s.whatsapp.net'


if (!prem.includes(jidFormat) && !expireDB[jidFormat]) {
  return reply(`❌ ${cekNomor} Not a Premium User
> *Ketik .sewa untuk sewa*
Format: .sewa <HARI>d
Contoh: .sewa 1d`)
}

const moment = require('moment-timezone')
require('moment/locale/id')
moment.locale('id')

if (expireDB[jidFormat]) {
const expired = Number(expireDB[jidFormat])
const sisa = expired - Date.now()

const validUntil = moment(expired)
  .tz('Asia/Jakarta')
  .format('DD MMMM YYYY')

const pukul = moment(expired)
  .tz('Asia/Jakarta')
  .format('HH:mm:ss') + ' WIB'

const teks = `💎 𝙋𝙍𝙀𝙈𝙄𝙐𝙈 𝙄𝙉𝙁𝙊

👤 𝙐𝙨𝙚𝙧 : @${cekNomor}
💠 𝙎𝙩𝙖𝙩𝙪𝙨 : 𝙋𝙧𝙚𝙢𝙞𝙪𝙢
🆔 𝙍𝙤𝙡𝙚 : 𝙋𝙧𝙚𝙢𝙞𝙪𝙢 𝙐𝙨𝙚𝙧

⏳ 𝙎𝙞𝙨𝙖 : ${formatDuration(sisa)}
📅 𝙏𝙖𝙣𝙜𝙜𝙖𝙡 : ${validUntil}
🕒 𝙋𝙪𝙠𝙪𝙡 : ${pukul}`

return xwyrken.sendMessage(m.chat, {
  text: teks,
  mentions: [jidFormat]
}, { quoted: m })

} else {

const teks = `💎 𝙋𝙍𝙀𝙈𝙄𝙐𝙈 𝙄𝙉𝙁𝙊

👤 𝙐𝙨𝙚𝙧 : @${cekNomor}
💠 𝙎𝙩𝙖𝙩𝙪𝙨 : 𝙋𝙧𝙚𝙢𝙞𝙪𝙢
🆔 𝙍𝙤𝙡𝙚 : 𝙋𝙚𝙧𝙢𝙖𝙣𝙚𝙣

⏳ 𝙎𝙞𝙨𝙖 : 𝙋𝙚𝙧𝙢𝙖𝙣𝙚𝙣
📅 𝙀𝙭𝙥𝙞𝙧𝙚𝙙 : 𝙏𝙞𝙙𝙖𝙠 𝙖𝙙𝙖
🕒 𝙋𝙪𝙠𝙪𝙡 : 𝙏𝙞𝙙𝙖𝙠 𝙖𝙙𝙖`

return xwyrken.sendMessage(m.chat, {
  text: teks,
  mentions: [jidFormat]
}, { quoted: m })

}
}
break

case 'listprem': {
  const allowedOwner = '6287890308091@s.whatsapp.net' // ganti nomor owner kamu
  if (sender !== allowedOwner) return reply('❌ Hanya owner yang bisa menambahkan premium.')

  if (prem.length === 0) {
    return reply('📭 Belum ada user premium.')
  }

  let teks = '*三⟢ List User Premium*\n\n'
  prem.forEach((jid, i) => {
    const nomor = jid.split('@')[0]
    if (expireDB[jid]) {
      const sisa = expireDB[jid] - Date.now()
      teks += `${i + 1}. wa.me/${nomor} (⏳ ${formatDuration(sisa)})\n`
    } else {
      teks += `${i + 1}. wa.me/${nomor} (♾️ Permanen)\n`
    }
  })

  reply(teks)
}
break
      case "win": {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!m.quoted || !m.quoted.text) {
    return reply("❌ Harap reply pesan dengan format data yang valid!");
  }

  const emojis = ['♦'];

  const getFee = (n) => Math.floor(n / 10) + 1

  const lines = m.quoted.text.split("\n").filter(line => line.trim() !== "");
  const dataKategori = {};
  const feeKategori = {};
  let currentKategori = null;

  for (let line of lines) {
    const isKategori = /^.+:\s*$/i.test(line.trim());
    if (isKategori) {
      currentKategori = line.trim().slice(0, -1).trim();
      dataKategori[currentKategori] = [];
      feeKategori[currentKategori] = 0;
      continue;
    }

    if (currentKategori) {
      const match = line.match(/^([^\d]*?)(\d+)(\w*)$/);
      if (match) {
        const nama = (match[1] || "").trim().toUpperCase();
        const angkaAwal = parseInt(match[2]);
        const tambahanHuruf = (match[3] || "").trim();

        const biaya = getFee(angkaAwal);
        feeKategori[currentKategori] += biaya;

        const isTambahan = tambahanHuruf.length > 0;
        const angkaAkhir = isTambahan ? angkaAwal - biaya : angkaAwal * 2 - biaya;

        dataKategori[currentKategori].push({
          nama,
          angkaAwal,
          angkaAkhir,
          tambahanHuruf
        });
      }
    }
  }

  const kategoriKeys = Object.keys(dataKategori);
  if (kategoriKeys.length !== 2) {
    return reply("❌ Harus ada tepat *2 kategori*. Contoh format:\n\nTEAM1:\nNAMA 100\n...\n\nTEAM2:\nNAMA 300P\n...");
  }

  const formatHasil = (data) => {
    return data.map(item =>
      `${item.nama} ${item.angkaAwal} \\ ${item.angkaAkhir} ${item.tambahanHuruf || ""}`.trim()
    ).join("\n");
  };

  let hasilOutput = "";
  let feeOutput = "";
  let totalFee = 0;

  for (let kategori of kategoriKeys) {
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    hasilOutput += `${emoji} *${kategori.toUpperCase()}*:\n`;
    hasilOutput += formatHasil(dataKategori[kategori]) || "Tidak ada";
    hasilOutput += `\n\n`;

    const fee = feeKategori[kategori];
    feeOutput += `𝙁𝙀𝙀 ${kategori.toUpperCase()} : ${fee}\n`;
    totalFee += fee;
  }

  hasilOutput += `${feeOutput} 𝕊𝔼𝕄𝕌𝔸 𝔽𝔼𝔼 : *${totalFee}*`;
  reply(hasilOutput.trim());
}
break;
case 'fee': {
  if (!isPremium) {
    return xwyrken.sendMessage(m.chat, {
      react: { text: `❌`, key: m.key }
    })
  }

  if (!m.quoted || !m.quoted.text) {
    return reply('❌ Harap reply pesan dengan format data yang valid!')
  }

  const emojis = ['🎲', '🎲']

  // =========================
  // RUMUS FEE
  // =========================
  const getFee = (n) => Math.floor(n / 10) + 1

  const lines = m.quoted.text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line !== '')

  const dataKategori = {}
  const feeKategori = {}

  let currentKategori = null

  // Nama list yang diminta
  // Contoh: .fee kanan
  const pilihKategori = args
    .join(' ')
    .trim()
    .toUpperCase()

  // =========================
  // BACA PESAN
  // =========================
  for (let line of lines) {

    // =========================
    // DETEKSI NAMA LIST
    // Contoh:
    // B:
    // KANAN:
    // KIRI:
    // =========================
    const kategoriMatch = line.match(/^(.+?)\s*:\s*$/)

    if (kategoriMatch) {
      currentKategori = kategoriMatch[1].trim().toUpperCase()

      if (!dataKategori[currentKategori]) {
        dataKategori[currentKategori] = []
        feeKategori[currentKategori] = 0
      }

      continue
    }

    // =========================
    // JIKA TIDAK ADA NAMA LIST
    // =========================
    if (!currentKategori) {
      currentKategori = 'LIST'

      if (!dataKategori[currentKategori]) {
        dataKategori[currentKategori] = []
        feeKategori[currentKategori] = 0
      }
    }

    // =========================
    // CARI ANGKA
    // =========================
    const angkaMatch = line.match(/\d+/)

    if (!angkaMatch) continue

    const angkaAwal = parseInt(angkaMatch[0])

    // =========================
    // CARI NAMA
    // =========================
    let nama = line
      .substring(0, angkaMatch.index)
      .trim()
      .replace(/\s+/g, ' ')
      .toUpperCase()

    if (!nama) {
      nama = 'TANPA NAMA'
    }

    // =========================
    // TEKS SETELAH ANGKA
    // =========================
    const setelahAngka = line.substring(
      angkaMatch.index + angkaMatch[0].length
    )

    // =========================
    // CEK LF
    // =========================
    const isLF =
      /(?:^|[^A-Za-z])LF(?:[^A-Za-z]|$)/i.test(setelahAngka) ||
      /LF$/i.test(setelahAngka.trim())

    // =========================
    // TAMBAHAN D / P / DLL
    // HANYA UNTUK OUTPUT
    // =========================
    let tambahanHuruf = ''

    if (isLF) {
      tambahanHuruf = 'LF'
    } else {
      const hurufMatch = setelahAngka.match(/[a-zA-Z]+/)

      if (hurufMatch) {
        tambahanHuruf = hurufMatch[0].toUpperCase()
      }
    }

    // =========================
    // FEE SEMUA BARIS
    // =========================
    const biaya = getFee(angkaAwal)

    // =========================
    // HITUNG ANGKA AKHIR
    // =========================
    let angkaAkhir

    if (isLF) {
      // KHUSUS LF
      angkaAkhir = angkaAwal - biaya
    } else {
      // SELAIN LF
      angkaAkhir = angkaAwal * 2 - biaya
    }

    // =========================
    // SIMPAN DATA
    // =========================
    dataKategori[currentKategori].push({
      nama,
      angkaAwal,
      angkaAkhir,
      tambahanHuruf
    })

    // SEMUA BARIS MASUK FEE
    feeKategori[currentKategori] += biaya
  }

  // =========================
  // CEK APAKAH ADA DATA
  // =========================
  const semuaKategori = Object.keys(dataKategori)

  if (semuaKategori.length < 1) {
    return reply('❌ Tidak ada data yang terbaca!')
  }

  // =========================
  // PILIH LIST TERTENTU
  // =========================
  let kategoriKeys = semuaKategori

  if (pilihKategori) {

    const ditemukan = semuaKategori.find(
      kategori =>
        kategori.toUpperCase() === pilihKategori
    )

    if (!ditemukan) {
      return reply(
        `❌ List *${pilihKategori}* tidak ditemukan!\n\n` +
        `List tersedia:\n` +
        semuaKategori.map(x => `• ${x}`).join('\n')
      )
    }

    kategoriKeys = [ditemukan]
  }

  // =========================
  // FORMAT DATA
  // =========================
  const formatHasil = (data) => {
    return data.map(item => {

      let hasil =
        `${item.nama} ${item.angkaAwal} \\ ${item.angkaAkhir}`

      if (item.tambahanHuruf) {
        hasil += ` ${item.tambahanHuruf}`
      }

      return hasil

    }).join('\n')
  }

  // =========================
  // OUTPUT
  // =========================
  let hasilOutput = ''
  let totalFee = 0

  kategoriKeys.forEach((kategori, i) => {

    const emoji = emojis[i] || '⚓️'

    hasilOutput +=
      `${emoji} ${kategori} :\n`

    hasilOutput +=
      formatHasil(dataKategori[kategori])

    hasilOutput += '\n\n'

    const fee = feeKategori[kategori]

    hasilOutput +=
      `*𝐅𝐄𝐄 ${kategori} : ${fee}*\n\n`

    totalFee += fee
  })

  // =========================
  // TOTAL
  // HANYA JIKA 2+ LIST
  // =========================
  if (kategoriKeys.length > 1) {
    hasilOutput +=
      `*𝐓𝐎𝐓𝐀𝐋 𝐀𝐋𝐋 𝐅𝐄𝐄 : ${totalFee}*`
  }

  reply(hasilOutput.trim())

  break
}            
case 'fee1': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})
  if (!m.quoted || !m.quoted.text) return reply('❌ Harap reply pesan dengan format data yang valid!');

  const emojis = ['🦄', '🐴'];

  const getFee = (n) => Math.floor(n / 10) + 1;

  const lines = m.quoted.text.split('\n').filter(line => line.trim() !== '');
  const dataKategori = {};
  const feeKategori = {};
  let currentKategori = null;

  for (let line of lines) {
    const isKategori = /^.+:\s*$/i.test(line.trim());
    if (isKategori) {
      currentKategori = line.trim().slice(0, -1).trim();
      dataKategori[currentKategori] = [];
      feeKategori[currentKategori] = 0;
      continue;
    }

    if (currentKategori) {
      const match = line.match(/^([^\d]*?)(\d+)(\w*)$/);
      if (match) {
        const nama = (match[1] || '').trim().toUpperCase();
        const angkaAwal = parseInt(match[2]);
        const tambahanHuruf = (match[3] || '').trim();

        const biaya = getFee(angkaAwal);
        feeKategori[currentKategori] += biaya;

        const isTambahan = tambahanHuruf.length > 0;
        const angkaAkhir = isTambahan ? angkaAwal - biaya : angkaAwal * 2 - biaya;

        dataKategori[currentKategori].push({
          nama,
          angkaAwal,
          angkaAkhir,
          tambahanHuruf
        });
      }
    }
  }

  const kategoriKeys = Object.keys(dataKategori);
  if (kategoriKeys.length !== 2) {
    return reply('❌ Harus ada tepat *2 kategori*. Contoh format:\n\nTEAM1:\nNAMA 100\n...\n\nTEAM2:\nNAMA 300P\n...');
  }

  const formatHasil = (data) =>
    data
      .map(item => `${item.nama} ${item.angkaAwal} \\ ${item.angkaAkhir} ${item.tambahanHuruf || ''}`.trim())
      .join('\n');

  let hasilOutput = '';
  let feeOutput = '';
  let totalFee = 0;

  kategoriKeys.forEach((kategori, i) => {
    const emoji = emojis[i] || '🐴';
    hasilOutput += `${emoji} *${kategori.toUpperCase()}*:\n`;
    hasilOutput += formatHasil(dataKategori[kategori]) || 'Tidak ada';
    hasilOutput += '\n\n';

    const fee = feeKategori[kategori];
    feeOutput += `𝗙𝗘𝗘 ${kategori.toUpperCase()} : ${fee}\n`;
    totalFee += fee;
  });

  hasilOutput += `${feeOutput} 𝗧𝗢𝗧𝗔𝗟 𝗔𝗟𝗟 𝗙𝗘𝗘 : *${totalFee}*`;
  reply(hasilOutput.trim());
  break;
}case 'lwg': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const fs = require('fs')
  const path = './all/database'

  const userFile = './database/userdata.json'
  const gameFile = `${path}/gamehistory.json`
  const lwFile = `${path}/lwinfo.json`

  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const gameData = fs.existsSync(gameFile) ? JSON.parse(fs.readFileSync(gameFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

const id = sender

const lwInfo = lwData[id] || {}

const lwText = lwInfo.text || '*⁉️ BELUM DI SET MELALUI .setlw*'

const playerTitle = lwInfo.playerTitle || 'SALDO PEMAIN'
const lfTitle = lwInfo.lfTitle || 'SALDO LF'

  const { performance } = require('perf_hooks');
  const os = require('os');
  const moment = require('moment-timezone');

  const old = performance.now();
  const speed = (performance.now() - old).toFixed(0);
  const uptime = process.uptime();

  require('moment/locale/id');
moment.locale('id');

const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase();

const formatRuntime = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hrs} JAM ${mins} MENIT`;
};

  const used = process.memoryUsage();
  const ram = (used.heapUsed / 1024 / 1024).toFixed(2);
  let output = `${lwText}\n\n*${waktu}*\n`

const games = gameData[id] || []
if (games.length === 0) {
  output += `GAME 1 : FRESH\n\n`
} else {

 games.forEach((g, i) => {
  const match = g.match(/^([BK])\s+(\d+).*?(\d+)\s*\/\s*(\d+)$/i)

  if (match) {
    const [, hk, skor, total, fee] = match
    output += `GAME ${i + 1} : ${hk} ${skor} (${total}) / ${fee}\n`
  } else {
    output += `GAME ${i + 1} : ${g}\n`
  }
})
    
}

  const saldo = (userData[id] && userData[id].saldo) ? userData[id].saldo : {}
  const semuaNama = Object.entries(saldo)

  const pemainPositif =
semuaNama
  .filter(([_, saldo]) => saldo > 0)
  .sort((a, b) => b[1] - a[1]) // 🔥 URUT TERBESAR KE TERKECIL

const maxSaldo = pemainPositif.length
  ? Math.max(...pemainPositif.map(([_, saldo]) => saldo))
  : 0

const positif = pemainPositif.map(([nama, saldo]) => {
  const emoji = saldo === maxSaldo ? ' 👑' : ''
  return `${nama} ${saldo}${emoji}`
})

  const maxNegatif = Math.max(
  0,
  ...semuaNama
    .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
    .map(([_, saldo]) => Math.abs(saldo))
)

const negatif = semuaNama
  .filter(([nama, saldo]) => saldo < 0 && userData[id].pernahLF?.[nama])
  .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])) // 🔥 TAMBAH INI
  .map(([nama, saldo]) => {
  const emoji = Math.abs(saldo) === maxNegatif ? ' 😴' : ''
  return `${nama} ${saldo}${emoji}`
})

  const totalPositif = semuaNama.reduce((acc, [_, val]) => val > 0 ? acc + val : acc, 0)
  const totalNegatif = semuaNama.reduce((acc, [_, val]) => val < 0 ? acc + val : acc, 0)

output += `\n*${playerTitle} (${totalPositif})*\n${positif.join('\n') || '(0)'}`

if (negatif.length > 0) {
  output += `\n\n*${lfTitle} (${totalNegatif})*\n${negatif.join('\n')}`
}

reply(output)
}
break
case 'lwh': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const fs = require('fs')
  const path = './all/database'

  const userFile = './database/userdata.json'
  const gameFile = `${path}/gamehistory.json`
  const lwFile = `${path}/lwinfo.json`

  const gameData = fs.existsSync(gameFile) ? JSON.parse(fs.readFileSync(gameFile)) : {}
  const lwData = fs.existsSync(lwFile) ? JSON.parse(fs.readFileSync(lwFile)) : {}

  const id = sender
    const lwInfo = lwData[id]

const lwText = typeof lwInfo === 'object'
  ? (lwInfo.text || '*⁉️ BELUM DI SET MELALUI .setlw*')
  : (lwInfo || '*⁉️ BELUM DI SET MELALUI .setlw*')

  const moment = require('moment-timezone')
  require('moment/locale/id')
  moment.locale('id')

  const waktu = moment.tz('Asia/Jakarta').format('dddd DD MMMM YYYY').toUpperCase()

// ambil jid & nomor pengirim
const jid = m.sender;
const nomor = jid.split('@')[0];

  // CEGAH ERROR JIKA BELUM ADA GAME
  if (!gameData[id] || gameData[id].length === 0)
    return reply(`${lwText}\n\n*TIDAK ADA RIWAYAT GAME*`)

  let out = `${lwText}\n\n`;

  const playerGames = gameData[id]

  for (let i = 0; i < playerGames.length; i++) {
    let gameText = playerGames[i]

 // Hapus fee "/ angka"
  gameText = gameText.replace(/\s*\/\s*\d+/, '');

  // Pisahkan angka nempel huruf → 28GACOR → 28 GACOR
  gameText = gameText.replace(/(\d+)([A-Za-z])/g, '$1 $2');

  // Pisahkan huruf nempel angka → wpk28 → wpk 28
  gameText = gameText.replace(/([A-Za-z]+)(\d+)/g, '$1 $2');

  // Pisahkan semua kata
  const parts = gameText.trim().split(/\s+/);

  // Format:
  // Contoh parts: [ 'k', '28', 'GACOR😊', '71' ]
  if (parts.length >= 3) {
    const H = parts[0].toUpperCase(); // huruf depan
    const X = parts[1];               // angka mid
    const P = parts[parts.length - 1]; // profit = angka paling belakang

    // Gabungkan kata tengah selain H, X, dan P
    const Y = parts.slice(2, -1).join(" ");

    if (Y.length > 0) {
      // Ada teks → tampilkan teks
      gameText = `${H} ${X} *${P}* *${Y}*`;
    } else {
      // Tidak ada teks → tanpa tambahan
      gameText = `${H} ${X} *${P}*`;
    }
  }

  out += `*GAME ${i + 1}* : ${gameText}\n`;
}

  reply(out.trim())
}
break
case 'rvo':
case 'readviewonce': {
    if (!isPremium) return reply('hanya admin dan owner')
    if (!m.quoted) return reply(`Balas pesan viewonce dengan caption ${prefix + command}`);
    
    try {
        const quoted = m.quoted;
        const media = await quoted.download();
        const type = quoted.mtype;

        if (type === 'videoMessage') {
            await xwyrken.sendMessage(m.chat, {
                video: media,
                caption: `_Berhasil membuka pesan viewonce_`,
                mimetype: 'video/mp4'
            }, { quoted: m });

        } else if (type === 'imageMessage') {
            await xwyrken.sendMessage(m.chat, {
                image: media,
                caption: `_Berhasil membuka pesan viewonce_`
            }, { quoted: m });

        } else {
            reply('Jenis pesan viewonce tidak dikenali.');
        }

    } catch (err) {
        console.error('Error buka viewonce:', err.message);
        reply('Gagal membuka pesan viewonce. Mungkin format tidak didukung.');
    }
    break;
}
case 'lw': {
    // CEK PREMIUM
    if (!isPremium) {
        return xwyrken.sendMessage(
            m.chat, 
            { text: "❌ Menu LW hanya untuk User Premium" }, 
            { quoted: m }
        )
    }

    const buttons = [
        {
            buttonId: "lwh",
            buttonText: { displayText: "🎲 HISTORY GAME" },
            type: 1
        },
        {
            buttonId: "lwg",
            buttonText: { displayText: "🧾 HISTORY & SALDO" },
            type: 1
        }
    ]

    const buttonMessage = {
        text: "*📘MENU LW*\nSilahkan pilih tombol di bawah :",
        footer: "YANS BOTZ",
        buttons: buttons,
        headerType: 1
    }

    await xwyrken.sendMessage(m.chat, buttonMessage, { quoted: m })
}
break
case 'h': case 'ht': {
  if (!isGroup) return reply('❗ Hanya bisa di grup!')
  if (!prem.includes(sender)) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const metadata = await xwyrken.groupMetadata(from)
  const participants = metadata.participants.map(p => p.id)

  if (!global.lastH) global.lastH = {}

let text = global.lastH[sender] || 'Pik woyy!'

  if (m.quoted && m.quoted.text) {
    text = m.quoted.text
  } else if (args.length > 0) {
    text = args.join(' ')
  }

  xwyrken.sendMessage(from, { text, mentions: participants }, { quoted: m })
}
break
case 'antilink1':
case 'antilink2':
case 'antilinkoff': {
  if (!isGroup) return reply('⚠️ KHUSUS GRUP')
  if (!isPremium) return reply('❌ KHUSUS PREMIUM')

  const metadata = await xwyrken.groupMetadata(from)

  const isAdmin = metadata.participants.some(p =>
    p.jid === sender && p.admin !== null
  )

  if (!isAdmin) return reply('❌ KHUSUS ADMIN GRUP')

  const mode = command === 'antilinkoff' ? null : command

  if (mode) {
    antilinkDB[from] = mode
    reply(`✅ Antilink aktif: *${mode.toUpperCase()}*`)
  } else {
    delete antilinkDB[from]
    reply('✅ Antilink dimatikan')
  }

  fs.writeFileSync(antilinkFile, JSON.stringify(antilinkDB, null, 2))
}
break              
case 'accon': {
  if (!isOwner) return m.reply('❌ Khusus owner!')

  if (!groupSetting[m.chat]) groupSetting[m.chat] = {}
  groupSetting[m.chat].accNotif = true
  saveSetting()

  m.reply('✅ Notif ACC diaktifkan!')
}
break
case 'accoff': {
  if (!isOwner) return m.reply('❌ Khusus owner!')

  if (!groupSetting[m.chat]) groupSetting[m.chat] = {}
  groupSetting[m.chat].accNotif = false
  saveSetting()

  m.reply('❌ Notif ACC dimatikan!')
}
break   
case 'hapus': 
case 'lunas': {
  if (!isPremium) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const fs = require('fs')
  const nama = args.join(' ').trim().toUpperCase()
  if (!nama) return reply('⚠️ Contoh: .hapus YANS')

  const userFile = './database/userdata.json'
  const userData = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile)) : {}
  const id = sender

  if (!userData[id] || !userData[id].saldo || !(nama in userData[id].saldo)) {
    return reply(`❌ Tidak ada saldo atas nama ${nama}.`)
  }

  // ambil saldo sebelum dihapus
  const saldoSebelum = userData[id].saldo[nama]

  // hapus data
  delete userData[id].saldo[nama]

  fs.writeFileSync(userFile, JSON.stringify(userData, null, 2))

  reply(`*三⟢ Succes Cleared Balance*
𐙚︎ Nick : ${nama}
𐙚 Saldo Before : ${saldoSebelum}
𐙚 Saldo New : 0`)
}
break

case 'tag': {
  if (!isGroup) return reply('❗ Hanya bisa di grup!')
  if (!prem.includes(sender)) return xwyrken.sendMessage(m.chat, { react: { text: `❌`, key: m.key }})

  const metadata = await xwyrken.groupMetadata(from)
  const participants = metadata.participants.map(p => p.id)

  let text = 'OPEN ALL 2+ TF PP'

  if (m.quoted && m.quoted.text) {
    text = m.quoted.text
  } else if (args.length > 0) {
    text = args.join(' ')
  }

  xwyrken.sendMessage(from, { text, mentions: participants }, { quoted: m })
}
    }
  } catch (err) {
    console.error(err)
  }
}
// HANDLER TOMBOL LW PREMIUM ONLY
if (m.message?.buttonsResponseMessage) {

    const buttonId = m.message.buttonsResponseMessage.selectedButtonId
    const senderBtn = m.sender

    // CEK PREMIUM
    if (!isPremium) {
        return xwyrken.sendMessage(
            m.chat,
            { text: "❌ Tombol ini hanya bisa digunakan oleh User Premium" }
        )
    }

    switch (buttonId) {
        case "lwh":
            command = "lwh"
            break

        case "lwg":
            command = "lwg"
            break
    }
}
function formatDuration(ms) {
  const d = Math.floor(ms / (24 * 60 * 60 * 1000))
  const h = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
  const m = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000))
  return `${d} hari ${h} jam ${m} menit`
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  log.warn(chalk.yellow(`🔄 File changed: ${__filename}`))
  log.info(chalk.blue('🔄 Reloading...'))
  delete require.cache[file]
  require(file)
})