require('./setting')

const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  generateForwardMessageContent,
  prepareWAMessageMedia,
  generateWAMessageFromContent,
  generateMessageID,
  downloadContentFromMessage,
  makeInMemoryStore,
  jidDecode,
  getAggregateVotesInPollMessage,
  proto
} = require('@whiskeysockets/baileys')

const fs = require('fs')
const pino = require('pino')
const chalk = require('chalk')
const path = require('path')
const readline = require('readline')
const FileType = require('file-type')
const yargs = require('yargs/yargs')
const _ = require('lodash')
const { Boom } = require('@hapi/boom')
const PhoneNumber = require('awesome-phonenumber')
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('./lib/exif')
const { smsg, isUrl, generateMessageTag, getBuffer, getSizeMedia, fetchJson, await, sleep } = require('./lib/myfunc')

const question = (text) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  return new Promise(resolve => rl.question(text, resolve))
}

var low
try {
  low = require('lowdb')
} catch (e) {
  low = require('./lib/lowdb')
}
const { Low, JSONFile } = low
const mongoDB = require('./lib/mongoDB')

const store = makeInMemoryStore({
  logger: pino().child({ level: 'silent', stream: 'store' })
})

global.opts = new Object(yargs(process.argv.slice(2)).exitProcess(false).parse())
global.db = new Low(
  /https?:\/\//.test(opts['db'] || '')
    ? new cloudDBAdapter(opts['db'])
    : /mongodb/.test(opts['db'])
      ? new mongoDB(opts['db'])
      : new JSONFile('./src/database.json')
)
global.DATABASE = global.db

global.loadDatabase = async function loadDatabase() {
  if (global.db.reading) {
    return new Promise(resolve => setInterval(function () {
      !global.db.reading
        ? (clearInterval(this), resolve(global.db.data == null ? global.loadDatabase() : global.db.data))
        : null
    }, 1000))
  }
  if (global.db.data !== null) return
  global.db.reading = true
  await global.db.read()
  global.db.reading = false
  global.db.data = {
    users: {},
    chats: {},
    game: {},
    database: {},
    settings: {},
    setting: {},
    others: {},
    sticker: {},
    ...(global.db.data || {})
  }
  global.db.chain = _.chain(global.db.data)
}
loadDatabase()

async function connectToWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState(global.sessionName)

  const conn = makeWASocket({
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    auth: state,
    browser: ['Ubuntu', 'Chrome', '20.0.04'],
    version: [2, 3000, 1056491763]

  })

  if (true && !conn.authState.creds.registered) {
    console.log(chalk.yellow('\n╭──────────────────────────────────────╮'))
    console.log(chalk.yellow('│') + chalk.bold.white('        WHATSAPP PAIRING SETUP        ') + chalk.yellow('│'))
    console.log(chalk.yellow('╰──────────────────────────────────────╯'))
    console.log(chalk.white(' Creator : ') + chalk.cyanBright('Ruvey'))
    console.log(chalk.white(' Contact : ') + chalk.cyanBright('62895413124456'))
    console.log(chalk.white(' Format  : ') + chalk.white('Awali dengan 62 (contoh: 62895413124456)'))
    console.log('')

    const phoneNumber = await question(
      chalk.green('➤ ') + chalk.bold.white('Masukkan nomor WhatsApp: ')
    )

    console.log(chalk.white('\n⏳ Meminta pairing code...\n'))

    try {
      const pairingCode = await conn.requestPairingCode(phoneNumber, 'YANSSTZY')
      
      console.log(chalk.green('╭──────────────────────────────────────╮'))
      console.log(chalk.green('│') + chalk.bold.yellow('          PAIRING CODE KAMU           ') + chalk.green('│'))
      console.log(chalk.green('╰──────────────────────────────────────╯'))
      console.log('')
      console.log(chalk.yellow.bold(`      ${pairingCode.split('').join(' ')}      `))
      console.log('')
      console.log(chalk.white(' Cara pakai:'))
      console.log(chalk.white('  1. Buka WhatsApp di HP'))
      console.log(chalk.white('  2. Menu ⋮ → Perangkat Tertaut → Tautkan Perangkat'))
      console.log(chalk.white('  3. Pilih "Tautkan dengan nomor telepon"'))
      console.log(chalk.white('  4. Masukkan kode di atas'))
      console.log(chalk.white('\n Kode berlaku beberapa menit. Jangan tutup terminal.\n'))
    } catch (err) {
      console.log(chalk.red('\n✖ Gagal request pairing code: ') + chalk.white(err.message) + '\n')
      process.exit(1)
    }
  }

  conn.decodeJid = (jid) => {
    if (!jid) return jid
    if (/:\d+@/gi.test(jid)) {
      let decode = jidDecode(jid) || {}
      return (decode.user && decode.server && decode.user + '@' + decode.server) || jid
    } else return jid
  }

  conn.ev.on('messages.upsert', async (chatUpdate) => {
    try {
      mek = chatUpdate.messages[0]
      if (!mek.message) return
      mek.message = Object.keys(mek.message)[0] === 'ephemeralMessage'
        ? mek.message.ephemeralMessage.message
        : mek.message
      if (mek.key && mek.key.remoteJid === 'status@broadcast') return
      if (!conn.public && !mek.key.fromMe && chatUpdate.type === 'notify') return
      if (mek.key.id.startsWith('BAE5') && mek.key.id.length === 16) return
      m = smsg(conn, mek, store)
      require('./xwyrken')(conn, m, chatUpdate, store)
    } catch (err) {
      console.log(chalk.red('[ ERROR MESSAGE ] ') + chalk.white(err))
    }
  })

  conn.ev.on('call', async (calls) => {
    let anticall = global.anticall
    if (!anticall) return
    console.log(calls)
    for (let call of calls) {
      if (call.isGroup == false) {
        if (call.status == 'offer') {
          let caption = await conn.sendTextWithMentions(
            call.from,
            '*' + conn.user.name +
            '* tidak bisa menerima panggilan ' +
            (call.isVideo ? 'video' : 'suara') +
            '. Maaf @' + call.from.split('@')[0] +
            ' kamu akan diblokir. Silahkan hubungi Owner membuka blok !'
          )
          conn.sendContact(call.from, owner.map(v => v.split('@')[0]), caption)
          await sleep(8000)
          await conn.updateBlockStatus(call.from, 'block')
        }
      }
    }
  })

  conn.ev.on('contacts.update', (update) => {
    for (let contact of update) {
      let id = conn.decodeJid(contact.id)
      if (store && store.contacts) store.contacts[id] = { id: id, name: contact.notify }
    }
  })

  conn.getName = (jid, withoutContact = false) => {
    id = conn.decodeJid(jid)
    withoutContact = conn.withoutContact || withoutContact
    let v
    if (id.endsWith('@g.us')) {
      return new Promise(async (resolve) => {
        v = store.contacts[id] || {}
        if (!(v.name || v.subject)) v = conn.groupMetadata(id) || {}
        resolve(
          v.name || v.subject ||
          PhoneNumber('+' + id.replace('@s.whatsapp.net', '')).getNumber('international')
        )
      })
    } else {
      v = id === '0@s.whatsapp.net'
        ? { id, name: 'WhatsApp' }
        : id === conn.decodeJid(conn.user.id)
          ? conn.user
          : store.contacts[id] || {}
    }
    return (
      (withoutContact ? '' : v.name) ||
      v.subject ||
      v.verifiedName ||
      PhoneNumber('+' + jid.replace('@s.whatsapp.net', '')).getNumber('international')
    )
  }

  conn.sendContact = async (jid, data, quoted = '', options = {}) => {
    let contacts = []
    for (let id of data) {
      contacts.push({
        displayName: await conn.getName(id + '@s.whatsapp.net'),
        vcard: 'BEGIN:VCARD\nVERSION:3.0\nN:' +
          await conn.getName(id + '@s.whatsapp.net') +
          '\nFN:' + await conn.getName(id + '@s.whatsapp.net') +
          '\nitem1.TEL;waid=' + id + ':' + id +
          '\nitem1.X-ABLabel:Ponsel\nitem2.EMAIL;type=INTERNET:aplusscell@gmail.com\nitem2.X-ABLabel:Email\nitem3.URL:https://chat.whatsapp.com/HbCl8qf3KQK1MEp3ZBBpSf\nitem3.X-ABLabel:Instagram\nitem4.ADR:;;Indonesia;;;;\nitem4.X-ABLabel:Region\nEND:VCARD'
      })
    }
    conn.sendMessage(jid, {
      contacts: {
        displayName: contacts.length + ' Kontak',
        contacts
      },
      ...options
    }, { quoted })
  }

  conn.public = true
  conn.ev.on('creds.update', saveCreds)

  conn.downloadMediaMessage = async (message) => {
    let mime = (message.msg || message).mimetype || ''
    let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
    const stream = await downloadContentFromMessage(message, messageType)
    let buffer = Buffer.from([])
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk])
    }
    return buffer
  }

  conn.sendImage = async (jid, path, caption = '', quoted = '', options) => {
    let buffer = Buffer.isBuffer(path)
      ? path
      : /^data:.*?\/.*?;base64,/i.test(path)
        ? Buffer.from(path.split(',')[1], 'base64')
        : /^https?:\/\//.test(path)
          ? await await getBuffer(path)
          : fs.existsSync(path)
            ? fs.readFileSync(path)
            : Buffer.alloc(0)
    return await conn.sendMessage(jid, { image: buffer, caption: caption, ...options }, { quoted })
  }

  conn.sendText = (jid, text, quoted = '', options) =>
    conn.sendMessage(jid, { text: text, ...options }, { quoted })

  conn.sendTextWithMentions = async (jid, text, quoted, options = {}) =>
    conn.sendMessage(jid, {
      text: text,
      contextInfo: {
        mentionedJid: [...text.matchAll(/@(\d{0,16})/g)].map(v => v[1] + '@s.whatsapp.net')
      },
      ...options
    }, { quoted })

  conn.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
    let buff = Buffer.isBuffer(path)
      ? path
      : /^data:.*?\/.*?;base64,/i.test(path)
        ? Buffer.from(path.split(',')[1], 'base64')
        : /^https?:\/\//.test(path)
          ? await await getBuffer(path)
          : fs.existsSync(path)
            ? fs.readFileSync(path)
            : Buffer.alloc(0)
    let buffer
    if (options && (options.packname || options.author)) {
      buffer = await writeExifImg(buff, options)
    } else {
      buffer = await imageToWebp(buff)
    }
    await conn.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
    return buffer
  }

  conn.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
    let buff = Buffer.isBuffer(path)
      ? path
      : /^data:.*?\/.*?;base64,/i.test(path)
        ? Buffer.from(path.split(',')[1], 'base64')
        : /^https?:\/\//.test(path)
          ? await await getBuffer(path)
          : fs.existsSync(path)
            ? fs.readFileSync(path)
            : Buffer.alloc(0)
    let buffer
    if (options && (options.packname || options.author)) {
      buffer = await writeExifVid(buff, options)
    } else {
      buffer = await videoToWebp(buff)
    }
    await conn.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
    return buffer
  }

  conn.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
    let quoted = message.msg ? message.msg : message
    let mime = (message.msg || message).mimetype || ''
    let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
    const stream = await downloadContentFromMessage(quoted, messageType)
    let buffer = Buffer.from([])
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk])
    }
    let type = await FileType.fromBuffer(buffer)
    let trueFileName = attachExtension ? filename + '.' + type.ext : filename
    await fs.writeFileSync(trueFileName, buffer)
    return trueFileName
  }

  conn.cMod = (jid, message, text = '', sender = conn.user.id, options = {}) => {
    let mtype = Object.keys(message.message)[0]
    let isEphemeral = mtype === 'ephemeralMessage'
    if (isEphemeral) {
      mtype = Object.keys(message.message.ephemeralMessage.message)[0]
    }
    let msg = isEphemeral ? message.message.ephemeralMessage.message : message.message
    let content = msg[mtype]
    if (typeof content === 'string') msg[mtype] = text || content
    else if (content.caption) content.caption = text || content.caption
    else if (content.text) content.text = text || content.text
    if (typeof content !== 'string') msg[mtype] = { ...content, ...options }
    if (message.key.participant) {
      sender = message.key.participant = sender || message.key.participant
    } else if (message.key.participant) {
      sender = message.key.participant = sender || message.key.participant
    }
    if (message.key.remoteJid.includes('@s.whatsapp.net')) {
      sender = sender || message.key.remoteJid
    } else if (message.key.remoteJid.includes('@broadcast')) {
      sender = sender || message.key.remoteJid
    }
    message.key.remoteJid = jid
    message.key.fromMe = sender === conn.user.id
    return proto.WebMessageInfo.fromObject(message)
  }

  conn.sendFile = async (jid, path, filename, quoted = {}, options = {}) => {
    let buffer = await conn.getFile(path, true)
    let { filename: fileName, size, ext, mime, data } = buffer
    let messageType = ''
    let mimetype = mime
    let fileName_ = fileName
    if (options.asDocument) messageType = 'document'
    if (options.asSticker || /webp/.test(mime)) {
      let { writeExif } = require('./lib/sticker.js')
      let media = { mimetype: mime, data }
      fileName_ = await writeExif(media, {
        packname: global.packname,
        author: global.author,
        categories: options.categories ? options.categories : []
      })
      await fs.promises.unlink(fileName)
      messageType = 'sticker'
      mimetype = 'image/webp'
    } else if (/image/.test(mime)) messageType = 'image'
    else if (/video/.test(mime)) messageType = 'video'
    else if (/audio/.test(mime)) messageType = 'audio'
    else messageType = 'document'
    await conn.sendMessage(jid, {
      [messageType]: { url: fileName_ },
      mimetype,
      fileName: filename,
      ...options
    }, { quoted, ...options })
    return fs.promises.unlink(fileName_)
  }

  conn.parseMention = async (text) => {
    return [...text.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net')
  }

  conn.copyNForward = async (jid, message, forwardingScore = false, options = {}) => {
    let m
    if (options.readViewOnce) {
      message.message = message.message && message.message.ephemeralMessage && message.message.ephemeralMessage.message
        ? message.message.ephemeralMessage.message
        : message.message || undefined
      m = Object.keys(message.message.viewOnceMessage.message)[0]
      delete (message.message && message.message.viewOnceMessage
        ? message.message.viewOnceMessage
        : message.message || undefined)
      delete message.message.viewOnceMessage.message[m].viewOnce
      message.message = { ...message.message.viewOnceMessage.message }
    }
    let mtype = Object.keys(message.message)[0]
    let content = await generateForwardMessageContent(message, forwardingScore)
    let type = Object.keys(content)[0]
    let context = {}
    if (mtype != 'conversation') context = message.message[mtype].contextInfo
    content[type].contextInfo = { ...context, ...content[type].contextInfo }
    const waMessage = await generateWAMessageFromContent(jid, content, options
      ? {
          ...content[type],
          ...options,
          ...(options.contextInfo
            ? { contextInfo: { ...content[type].contextInfo, ...options.contextInfo } }
            : {})
        }
      : {})
    await conn.relayMessage(jid, waMessage.message, { messageId: waMessage.key.id })
    return waMessage
  }

  conn.getFile = async (PATH, save) => {
    let res
    let data = Buffer.isBuffer(PATH)
      ? PATH
      : /^data:.*?\/.*?;base64,/i.test(PATH)
        ? Buffer.from(PATH.split(',')[1], 'base64')
        : /^https?:\/\//.test(PATH)
          ? await (res = await getBuffer(PATH))
          : fs.existsSync(PATH)
            ? (filename = PATH, fs.readFileSync(PATH))
            : typeof PATH === 'string'
              ? PATH
              : Buffer.alloc(0)
    let type = await FileType.fromBuffer(data) || { mime: 'application/octet-stream', ext: '.bin' }
    filename = path.join(__filename, '../src/' + new Date() * 1 + '.' + type.ext)
    if (data && save) fs.promises.writeFile(filename, data)
    return {
      res,
      filename,
      size: await getSizeMedia(data),
      ...type,
      data
    }
  }

  conn.serializeM = (m) => smsg(conn, m, store)

  conn.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update
    if (connection === 'close') {
      let reason = new Boom(lastDisconnect?.error)?.output.statusCode
      if (reason === DisconnectReason.badSession) {
        console.log(chalk.red('Bad Session File, Please Delete Session and Scan Again'))
        process.exit()
      } else if (reason === DisconnectReason.connectionClosed) {
        console.log(chalk.yellow('Connection closed, reconnecting....'))
        connectToWhatsApp()
      } else if (reason === DisconnectReason.connectionLost) {
        console.log(chalk.yellow('Connection Lost from Server, reconnecting...'))
        connectToWhatsApp()
      } else if (reason === DisconnectReason.connectionReplaced) {
        console.log(chalk.red('Connection Replaced, Another New Session Opened, Please Restart Bot'))
        process.exit()
      } else if (reason === DisconnectReason.loggedOut) {
        console.log(chalk.red('Device Logged Out, Please Delete Folder Session yusril and Scan Again.'))
        process.exit()
      } else if (reason === DisconnectReason.restartRequired) {
        console.log(chalk.yellow('Restart Required, Restarting...'))
        connectToWhatsApp()
      } else if (reason === DisconnectReason.timedOut) {
        console.log(chalk.yellow('Connection TimedOut, Reconnecting...'))
        connectToWhatsApp()
      } else {
        console.log(chalk.red('Unknown DisconnectReason: ' + reason + '|' + connection))
        connectToWhatsApp()
      }
    } else if (connection === 'open') {
      console.log(chalk.green('\n╭──────────────────────────────────────╮'))
      console.log(chalk.green('│') + chalk.bold.white('      BOT BERHASIL DI AKTIFKAN       ') + chalk.green('│'))
      console.log(chalk.green('╰──────────────────────────────────────╯'))
      console.log(chalk.white(' Nama Bot   : ') + chalk.cyanBright(conn.user.name || 'Bot'))
      console.log(chalk.white(' Nomor Bot  : ') + chalk.cyanBright(conn.user.id.split(':')[0]))
      console.log(chalk.white(' Status     : ') + chalk.greenBright('Online / Connected'))
      console.log(chalk.green('────────────────────────────────────────\n'))
    }
  })

  return conn
}

connectToWhatsApp()

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright('Update ' + __filename))
  delete require.cache[file]
  require(file)
})