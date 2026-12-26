import { dedent, markText, pyList, quote } from "./utils.mjs"

const pick = (ctx, list) => list[(ctx.id - 1) % list.length]
const record = (student) => `[${student.roll}, ${quote(student.name)}, ${markText(student.marks)}]`
const dictRecord = (student) =>
  `{'RollNo': ${student.roll}, 'Name': ${quote(student.name)}, 'Marks': ${markText(student.marks)}}`

export const filesAndDsQuestions = [
  {
    key: "filesearch",
    section: "C",
    build(ctx) {
      const first = ctx.students[0]
      return {
        prompt: pick(ctx, [
          `Write a program to search for a student record by RollNo in ${ctx.datFile}.`,
          `Write a program to find a student from ${ctx.datFile} using the roll number entered by the user.`,
          `Write a program to read ${ctx.datFile} and display the record that matches a given RollNo.`,
        ]),
        concept: "Binary file reading with pickle and EOFError",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import pickle

          f = open("${ctx.datFile}", "wb")
          pickle.dump(${record(ctx.students[0])}, f)
          pickle.dump(${record(ctx.students[1])}, f)
          pickle.dump(${record(ctx.students[2])}, f)
          f.close()

          search_roll = int(input("Enter Roll No to search: "))
          found = False
          f = open("${ctx.datFile}", "rb")
          try:
              while True:
                  rec = pickle.load(f)
                  if rec[0] == search_roll:
                      print("Record Found:", rec)
                      found = True
                      break
          except EOFError:
              pass
          f.close()
          if not found:
              print("Record not found")
        `,
        outputKind: "idle",
        output: dedent`
          Enter Roll No to search: ${first.roll}
          Record Found: ${record(first)}
        `,
        explanation: "pickle.load() reads one record at a time. EOFError tells us that the file has ended.",
      }
    },
  },
  {
    key: "seektell",
    section: "C",
    build(ctx) {
      const rest = ctx.seekText.slice(ctx.seekOffset)
      return {
        prompt: pick(ctx, [
          "Write a program to demonstrate seek() and tell() on a binary file.",
          `Write a program to show the working of seek() and tell() using a binary file (sample.dat).`,
          "Write a program that moves the file pointer with seek() and prints its position with tell().",
        ]),
        concept: "File pointer using seek() and tell()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          f = open("sample.dat", "wb")
          f.write(b"${ctx.seekText}")
          f.close()

          f = open("sample.dat", "rb")
          print("Position:", f.tell())
          f.seek(${ctx.seekOffset})
          print("Position after seek:", f.tell())
          print("Text:", f.read())
          f.close()
        `,
        outputKind: "idle",
        output: dedent`
          Position: 0
          Position after seek: ${ctx.seekOffset}
          Text: b'${rest}'
        `,
        explanation: "tell() returns the current position of the file pointer. seek() moves it to the given byte position.",
      }
    },
  },
  {
    key: "csv",
    section: "C",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to create a CSV file (${ctx.csvFile}) and write employee records into it.`,
          `Write a program to store employee details in a CSV file named ${ctx.csvFile} using the csv module.`,
          `Write a program to write three employee records into ${ctx.csvFile}.`,
        ]),
        concept: "Writing rows with csv.writer()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import csv

          f = open("${ctx.csvFile}", "w", newline="")
          writer = csv.writer(f)
          writer.writerow(["EmpID", "Name", "Salary"])
          writer.writerow([101, "${ctx.staff[0]}", ${ctx.salaries[0]}])
          writer.writerow([102, "${ctx.staff[1]}", ${ctx.salaries[1]}])
          writer.writerow([103, "${ctx.staff[2]}", ${ctx.salaries[2]}])
          f.close()
          print("${ctx.csvFile} created successfully")
        `,
        outputKind: "idle",
        output: `${ctx.csvFile} created successfully`,
        explanation: "csv.writer() writes each list as one row of the CSV file. newline=\"\" avoids blank lines in Windows.",
      }
    },
  },
  {
    key: "wordshash",
    section: "C",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to read a text file (${ctx.textFile}) and display each word separated by #.`,
          `Write a program to open ${ctx.textFile} and print all its words joined with the # symbol.`,
          `Write a program to display every word of ${ctx.textFile} with # between them.`,
        ]),
        concept: "Reading a text file and join()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          f = open("${ctx.textFile}", "w")
          f.write("${ctx.wordsText}")
          f.close()

          f = open("${ctx.textFile}", "r")
          text = f.read()
          words = text.split()
          print("#".join(words))
          f.close()
        `,
        outputKind: "idle",
        output: ctx.wordsText.split(/\s+/).join("#"),
        explanation: "split() breaks the line into words. join() puts a # between every word.",
      }
    },
  },
  {
    key: "linecount",
    section: "C",
    build(ctx) {
      const count = ctx.lines.filter((line) => line.startsWith(ctx.lineLetter)).length
      const writeText = ctx.lines.join("\\n") + "\\n"
      return {
        prompt: pick(ctx, [
          `Write a program to count the number of lines in ${ctx.lineFile} starting with the letter '${ctx.lineLetter}'.`,
          `Write a program to read ${ctx.lineFile} and count lines that begin with '${ctx.lineLetter}'.`,
          `Write a program to find how many lines of ${ctx.lineFile} start with the letter ${ctx.lineLetter}.`,
        ]),
        concept: "Line-wise file reading with startswith()",
        codeLabel: "Code (Python):",
        language: "Python",
        fileSample: { name: ctx.lineFile, text: ctx.lines.join("\n") },
        code: dedent`
          f = open("${ctx.lineFile}", "w")
          f.write("${writeText}")
          f.close()

          count = 0
          f = open("${ctx.lineFile}", "r")
          for line in f:
              if line.startswith("${ctx.lineLetter}"):
                  count = count + 1
          f.close()
          print("Lines starting with ${ctx.lineLetter}:", count)
        `,
        outputKind: "idle",
        output: `Lines starting with ${ctx.lineLetter}: ${count}`,
        explanation: "The for loop reads the file one line at a time. startswith() checks the first letter of each line.",
      }
    },
  },
  {
    key: "picklewrite",
    section: "C",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to write student records (RollNo, Name, Marks) into a binary file (${ctx.datFile}) using pickle.`,
          `Write a program to store three student records in ${ctx.datFile} with the help of pickle.`,
          `Write a program to save RollNo, Name and Marks of students in a binary file ${ctx.datFile}.`,
        ]),
        concept: "Writing records with pickle.dump()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import pickle

          f = open("${ctx.datFile}", "wb")
          pickle.dump(${record(ctx.students[0])}, f)
          pickle.dump(${record(ctx.students[1])}, f)
          pickle.dump(${record(ctx.students[2])}, f)
          f.close()
          print("Records written successfully")

          f = open("${ctx.datFile}", "rb")
          for i in range(3):
              print(pickle.load(f))
          f.close()
        `,
        outputKind: "idle",
        output: dedent`
          Records written successfully
          ${record(ctx.students[0])}
          ${record(ctx.students[1])}
          ${record(ctx.students[2])}
        `,
        explanation: "pickle.dump() converts each list into bytes and writes it. 'wb' opens the file for binary writing.",
      }
    },
  },
  {
    key: "queue",
    section: "D",
    build(ctx) {
      const q = [...ctx.queueStart]
      return {
        prompt: pick(ctx, [
          "Write a program to implement a Queue using a list (Enqueue, Dequeue, Display).",
          "Write a program to show Enqueue, Dequeue and Display operations on a queue made with a list.",
          "Write a program to implement queue operations using a Python list.",
        ]),
        concept: "Queue follows FIFO (First In First Out)",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          queue = ${pyList(ctx.queueStart)}

          def enqueue(item):
              queue.append(item)

          def dequeue():
              if len(queue) > 0:
                  return queue.pop(0)
              return "Queue is empty"

          def display():
              print("Queue:", queue)

          enqueue(${ctx.queueEnqueue})
          display()
          print("Removed:", dequeue())
          display()
        `,
        outputKind: "idle",
        output: dedent`
          Queue: ${pyList([...q, ctx.queueEnqueue])}
          Removed: ${q[0]}
          Queue: ${pyList(q.slice(1).concat(ctx.queueEnqueue))}
        `,
        explanation: "enqueue adds at the end with append(). dequeue removes from the front with pop(0), so the first item leaves first.",
      }
    },
  },
  {
    key: "stackdict",
    section: "D",
    build(ctx) {
      const first = ctx.students[0]
      const third = ctx.students[2]
      return {
        prompt: pick(ctx, [
          "Write a program to implement a Stack of dictionaries storing student data.",
          "Write a program to create a stack that stores student dictionaries and perform push and pop.",
          "Write a program to push two student records (as dictionaries) on a stack and pop one.",
        ]),
        concept: "Stack follows LIFO (Last In First Out)",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          stack = []

          def push(student):
              stack.append(student)

          def pop():
              if len(stack) > 0:
                  return stack.pop()
              return None

          student1 = {"RollNo": ${first.roll}, "Name": "${first.name}", "Marks": ${markText(first.marks)}}
          student2 = {"RollNo": ${third.roll}, "Name": "${third.name}", "Marks": ${markText(third.marks)}}
          push(student1)
          push(student2)
          print("Stack:", stack)
          print("Popped:", pop())
          print("Stack now:", stack)
        `,
        outputKind: "idle",
        output: dedent`
          Stack: [${dictRecord(first)}, ${dictRecord(third)}]
          Popped: ${dictRecord(third)}
          Stack now: [${dictRecord(first)}]
        `,
        explanation: "Each dictionary is one student. append() pushes it and pop() removes the last dictionary added.",
      }
    },
  },
  {
    key: "stacklist",
    section: "D",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to implement a Stack using a list (Push, Pop, Display).",
          "Write a program to perform push, pop and display operations on a stack made with a list.",
          "Write a program to implement basic stack operations using a Python list.",
        ]),
        concept: "Stack using append() and pop()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          stack = ${pyList(ctx.stackList)}
          stack.append(${ctx.stackPush})
          print("After push:", stack)
          item = stack.pop()
          print("Popped:", item)
          print("After pop:", stack)
        `,
        outputKind: "idle",
        output: dedent`
          After push: ${pyList([...ctx.stackList, ctx.stackPush])}
          Popped: ${ctx.stackPush}
          After pop: ${pyList(ctx.stackList)}
        `,
        explanation: "append() adds an item at the top of the stack and pop() removes the last item added.",
      }
    },
  },
]
