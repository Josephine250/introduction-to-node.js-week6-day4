#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import chalk from "chalk"

const FILE = path.join(import.meta.dirname, "..", "notes.json")

async function load() {
  try {
    return JSON.parse(await readFile(FILE, "utf8"))
  } catch (err) {
    if (err.code === "ENOENT") return []
    throw err
  }
}

const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2))
const success = (message) => console.log(chalk.green(message))

function fail(message) {
  console.error(chalk.red(message))
  process.exit(1)
}

async function add(text) {
  if (!text) fail('Usage: notes add "your note"')
  const notes = await load()
  notes.push(text)
  await save(notes)
  success(`Added: ${text}`)
}

async function list() {
  const notes = await load()
  if (notes.length === 0) return console.log(chalk.dim('No notes yet. Try: notes add "text"'))
  notes.forEach((note, i) => console.log(`${i + 1}. ${note}`))
}

async function remove(value) {
  const notes = await load()
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1 || number > notes.length) {
    fail("Give a note number from the list, e.g. notes remove 2")
  }
  const [removed] = notes.splice(number - 1, 1)
  await save(notes)
  success(`Removed: ${removed}`)
}

async function clear() {
  await save([])
  success("All notes cleared.")
}

const [command, argument] = process.argv.slice(2)

switch (command) {
  case "add": await add(argument); break
  case "list": await list(); break
  case "remove": await remove(argument); break
  case "clear": await clear(); break
  default:
    console.error(chalk.red("Unknown command."))
    console.log(chalk.dim('Commands: add "text" | list | remove <number> | clear'))
    process.exitCode = 1
}