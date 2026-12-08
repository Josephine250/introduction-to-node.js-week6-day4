import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const FILE = path.join(import.meta.dirname, "notes.json")

async function loadJSON(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"))
  } catch (err) {
    if (err.code === "ENOENT") return fallback
    throw err
  }
}

const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2))

function fail(message) {
  console.error(message)
  process.exit(1)
}

async function add(text) {
  if (!text) fail('Usage: node notes.js add "your note"')
  const notes = await loadJSON(FILE, [])
  notes.push(text)
  await save(notes)
  console.log(`Added: ${text}`)
}

async function list() {
  const notes = await loadJSON(FILE, [])
  if (notes.length === 0) return console.log("No notes yet.")
  notes.forEach((note, i) => console.log(`${i + 1}. ${note}`))
}

async function remove(value) {
  const notes = await loadJSON(FILE, [])
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1 || number > notes.length) {
    fail("Give a note number from the list, e.g. node notes.js remove 2")
  }
  const [removed] = notes.splice(number - 1, 1)
  await save(notes)
  console.log(`Removed: ${removed}`)
}

async function clear() {
  await save([])
  console.log("All notes cleared.")
}

const [command, argument] = process.argv.slice(2)

switch (command) {
  case "add": await add(argument); break
  case "list": await list(); break
  case "remove": await remove(argument); break
  case "clear": await clear(); break
  default: fail('Commands: add "text" | list | remove <number> | clear')
}