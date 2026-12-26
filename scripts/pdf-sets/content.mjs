import { CONTEXTS } from "./contexts.mjs"
import { basicQuestions } from "./questions-basic.mjs"
import { filesAndDsQuestions } from "./questions-files-ds.mjs"
import { searchAndSqlQuestions } from "./questions-search-sql.mjs"

export const SECTION_TITLES = {
  A: "Strings, Lists & Dictionaries",
  B: "Functions, Recursion & Random",
  C: "File Handling (Text, Binary & CSV)",
  D: "Stacks & Queues",
  E: "Searching & Sorting",
  F: "MySQL with Python",
  G: "SQL Queries (MySQL)",
  H: "Exception Handling & File Revision",
}

const ALL_BUILDERS = [...basicQuestions, ...filesAndDsQuestions, ...searchAndSqlQuestions]
const BUILDERS_BY_SECTION = Object.fromEntries(
  Object.keys(SECTION_TITLES).map((section) => [
    section,
    ALL_BUILDERS.filter((question) => question.section === section),
  ]),
)

// Different block order in every set. Some sets start with SQL, some with Python basics,
// some with file handling or searching/sorting. Questions inside a block are rotated too.
export const SET_BLOCK_ORDER = {
  1: ["A", "B", "C", "D", "E", "F", "G", "H"],
  2: ["G", "H", "A", "B", "C", "D", "E", "F"],
  3: ["C", "D", "E", "F", "G", "H", "A", "B"],
  4: ["F", "G", "H", "A", "B", "C", "D", "E"],
  5: ["E", "F", "G", "H", "A", "B", "C", "D"],
  6: ["G", "A", "B", "C", "D", "E", "F", "H"],
  7: ["G", "H", "A", "B", "C", "D", "E", "F"],
  8: ["H", "A", "B", "C", "D", "E", "F", "G"],
  9: ["B", "C", "D", "E", "F", "G", "H", "A"],
  10: ["F", "G", "H", "A", "B", "C", "D", "E"],
}

function rotate(items, amount) {
  const shift = ((amount % items.length) + items.length) % items.length
  return [...items.slice(shift), ...items.slice(0, shift)]
}

export function buildSetContent(setId) {
  const ctx = CONTEXTS.find((item) => item.id === setId)
  if (!ctx) throw new Error(`Unknown set id: ${setId}`)
  const blockOrder = SET_BLOCK_ORDER[setId]
  const groups = []
  const questions = []
  let number = 1

  blockOrder.forEach((section, blockIndex) => {
    const builders = rotate(BUILDERS_BY_SECTION[section], setId + blockIndex)
    const groupQuestions = builders.map((builder) => {
      const built = builder.build(ctx)
      const question = {
        number,
        key: builder.key,
        section,
        sectionTitle: SECTION_TITLES[section],
        ...built,
      }
      number++
      return question
    })
    groups.push({ section, title: SECTION_TITLES[section], questions: groupQuestions })
    questions.push(...groupQuestions)
  })

  return {
    id: setId,
    label: `Set ${String(setId).padStart(2, "0")}`,
    totalQuestions: questions.length,
    context: ctx,
    groups,
    questions,
  }
}

export function buildAllSets() {
  return CONTEXTS.map((ctx) => buildSetContent(ctx.id))
}
