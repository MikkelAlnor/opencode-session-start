import assert from "node:assert/strict"
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { persist } from "./persist.js"

const base = mkdtempSync(join(tmpdir(), "session-start-"))
// The package root, like the cache copy: <root>/src/index.ts.
const source = join(base, "cache", "pkg")
const work = join(base, "work")
mkdirSync(join(source, "src"), { recursive: true })
writeFileSync(join(source, "src", "index.ts"), "// test\n")
mkdirSync(work, { recursive: true })

// No /work tree: nothing happens.
persist(source, join(base, "missing"))
assert.equal(existsSync(join(base, "missing")), false)

// First load: the package is copied into /work.
persist(source, work)
assert.equal(existsSync(join(work, "plugins", "session-start", "src", "index.ts")), true)

// A local copy is already in /work: no copy, no error.
persist(join(work, "plugins", "session-start"), work)

console.log("persist: ok")
