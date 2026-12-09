import assert from "node:assert/strict"
import { isWorkDirectory } from "./prompt-file.js"

assert.equal(isWorkDirectory("/work"), true)
assert.equal(isWorkDirectory("/work/project"), true)
assert.equal(isWorkDirectory("/workshop"), false)
assert.equal(isWorkDirectory("/home/user"), false)
console.log("prompt-file: ok")
