import { parseArgs } from "node:util"

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { lang: { type: "string", default: "en" } },
})

const [name] = positionals
const greetings = { en: "Hello", rw: "Muraho" }

if (!name || !Object.hasOwn(greetings, values.lang)) {
  console.error("Usage: node greet.js <name> [--lang=en|rw]")
  process.exit(1)
}

console.log(`${greetings[values.lang]} ${name}!`)