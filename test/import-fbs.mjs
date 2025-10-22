import { glob, readFile, writeFile } from "node:fs/promises"
const { argv, execPath, exit } = process
const { dirname, filename } = import.meta

if (argv.some(arg => arg == "-h" || arg == "--help")) {
  console.log(`
    USAGE:

    $ ${execPath} ${filename} /path/to/flatbuffers
  `)
  exit()
}

console.log(`Globbing: ${argv.at(-1)}/**/*.fbs`)
const all_written = []
const fb = "flatbuffers/"
for await (const path of glob(`${argv.at(-1)}/**/*.fbs`)) {
  console.log(`Reading: ${path}`)
  const written = readFile(path, "utf8").then(async schema => {
    const relative = path.slice(path.lastIndexOf(fb) + fb.length)
    const slug = relative.replaceAll("/", "-")
    console.log(`Writing: ${dirname}/corpus/imported--${slug}.txt`)
    await writeFile(`${dirname}/corpus/imported--${slug}.txt`, `
========
${relative}
========
${schema}
--------
`)
  })
  all_written.push(written)
}
await Promise.all(all_written)
