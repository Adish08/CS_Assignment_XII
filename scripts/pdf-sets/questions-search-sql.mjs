import { dedent, markText, mysqlTable, pyList, quote } from "./utils.mjs"

const pick = (ctx, list) => list[(ctx.id - 1) % list.length]
const sorted = (items) => [...items].sort((a, b) => a - b)
const asciiSorted = (items, key) => [...items].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0))

function searchOutput(key, index) {
  return index >= 0 ? `Element ${key} found at index ${index}` : "Element not found"
}

export const searchAndSqlQuestions = [
  {
    key: "linear",
    section: "E",
    build(ctx) {
      const index = ctx.linearList.indexOf(ctx.linearKey)
      return {
        prompt: pick(ctx, [
          "Write a program to perform Linear Search on a list of integers.",
          "Write a program to search an element in a list using linear search.",
          "Write a program to find an integer in a list by checking each element one by one.",
        ]),
        concept: "Linear search checks one item at a time",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          def linear_search(arr, key):
              for i in range(len(arr)):
                  if arr[i] == key:
                      return i
              return -1

          numbers = ${pyList(ctx.linearList)}
          key = ${ctx.linearKey}
          pos = linear_search(numbers, key)
          if pos != -1:
              print("Element", key, "found at index", pos)
          else:
              print("Element not found")
        `,
        outputKind: "idle",
        output: searchOutput(ctx.linearKey, index),
        explanation: "The loop compares the key with every element from left to right. When it matches, the index is returned.",
      }
    },
  },
  {
    key: "binary",
    section: "E",
    build(ctx) {
      const index = ctx.binaryList.indexOf(ctx.binaryKey)
      return {
        prompt: pick(ctx, [
          "Write a program to perform Binary Search on a sorted list.",
          "Write a program to search a sorted list using binary search.",
          "Write a program to find an element in a sorted list by repeatedly dividing the search area in half.",
        ]),
        concept: "Binary search on a sorted list",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          def binary_search(arr, key):
              low = 0
              high = len(arr) - 1
              while low <= high:
                  mid = (low + high) // 2
                  if arr[mid] == key:
                      return mid
                  elif arr[mid] < key:
                      low = mid + 1
                  else:
                      high = mid - 1
              return -1

          numbers = ${pyList(ctx.binaryList)}
          key = ${ctx.binaryKey}
          pos = binary_search(numbers, key)
          if pos != -1:
              print("Element", key, "found at index", pos)
          else:
              print("Element not found")
        `,
        outputKind: "idle",
        output: searchOutput(ctx.binaryKey, index),
        explanation: "The list must be sorted. The middle element is checked first, then half of the list is ignored.",
      }
    },
  },
  {
    key: "bubble",
    section: "E",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to sort a list using Bubble Sort.",
          "Write a program to arrange a list in ascending order with Bubble Sort.",
          "Write a program to implement Bubble Sort on the given list.",
        ]),
        concept: "Compare adjacent elements and swap",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          numbers = ${pyList(ctx.bubbleList)}
          n = len(numbers)
          for i in range(n - 1):
              for j in range(n - i - 1):
                  if numbers[j] > numbers[j + 1]:
                      temp = numbers[j]
                      numbers[j] = numbers[j + 1]
                      numbers[j + 1] = temp
          print("Sorted list:", numbers)
        `,
        outputKind: "idle",
        output: `Sorted list: ${pyList(sorted(ctx.bubbleList))}`,
        explanation: "Neighbouring numbers are compared. If the left one is bigger, both are swapped.",
      }
    },
  },
  {
    key: "insertion",
    section: "E",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to sort a list using Insertion Sort.",
          "Write a program to sort a list in ascending order using Insertion Sort.",
          "Write a program to implement Insertion Sort.",
        ]),
        concept: "Take one element and insert it at the right place",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          numbers = ${pyList(ctx.insertionList)}
          for i in range(1, len(numbers)):
              key = numbers[i]
              j = i - 1
              while j >= 0 and numbers[j] > key:
                  numbers[j + 1] = numbers[j]
                  j = j - 1
              numbers[j + 1] = key
          print("Sorted list:", numbers)
        `,
        outputKind: "idle",
        output: `Sorted list: ${pyList(sorted(ctx.insertionList))}`,
        explanation: "Each new number is placed at its correct position among the numbers already sorted on its left.",
      }
    },
  },
  {
    key: "selection",
    section: "E",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to sort a list using Selection Sort.",
          "Write a program to sort a list in ascending order using Selection Sort.",
          "Write a program to implement Selection Sort.",
        ]),
        concept: "Find the smallest element and swap it",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          numbers = ${pyList(ctx.selectionList)}
          for i in range(len(numbers)):
              min_index = i
              for j in range(i + 1, len(numbers)):
                  if numbers[j] < numbers[min_index]:
                      min_index = j
              temp = numbers[i]
              numbers[i] = numbers[min_index]
              numbers[min_index] = temp
          print("Sorted list:", numbers)
        `,
        outputKind: "idle",
        output: `Sorted list: ${pyList(sorted(ctx.selectionList))}`,
        explanation: "In every round, the smallest remaining number is found and swapped with the current position.",
      }
    },
  },
  {
    key: "createtable",
    section: "F",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to create a table '${ctx.table}' in MySQL database '${ctx.db}' using Python.`,
          `Write a Python program to connect to the '${ctx.db}' database and create the '${ctx.table}' table.`,
          `Write a program using mysql.connector to create table '${ctx.table}' inside database '${ctx.db}'.`,
        ]),
        concept: "CREATE TABLE through mysql.connector",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import mysql.connector

          mydb = mysql.connector.connect(
              host="localhost",
              user="root",
              password="your_password",
              database="${ctx.db}"
          )
          cur = mydb.cursor()
          query = """CREATE TABLE ${ctx.table} (
              RollNo INT PRIMARY KEY,
              Name VARCHAR(50),
              Class VARCHAR(10),
              Marks FLOAT
          )"""
          cur.execute(query)
          mydb.commit()
          print("Table ${ctx.table} created successfully")
          mydb.close()
        `,
        outputKind: "idle",
        output: `Table ${ctx.table} created successfully`,
        explanation: "The cursor sends the CREATE TABLE query to MySQL. commit() saves the change.",
      }
    },
  },
  {
    key: "insertrow",
    section: "F",
    build(ctx) {
      const s = ctx.newStudent
      return {
        prompt: pick(ctx, [
          `Write a program to insert a record into the '${ctx.table}' table.`,
          `Write a Python program to add one new student record into '${ctx.table}'.`,
          `Write a program to insert a row in the '${ctx.table}' table using mysql.connector.`,
        ]),
        concept: "INSERT query with placeholders",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import mysql.connector

          mydb = mysql.connector.connect(
              host="localhost",
              user="root",
              password="your_password",
              database="${ctx.db}"
          )
          cur = mydb.cursor()
          sql = "INSERT INTO ${ctx.table} VALUES (%s, %s, %s, %s)"
          val = (${s.roll}, "${s.name}", "${s.cls}", ${markText(s.marks)})
          cur.execute(sql, val)
          mydb.commit()
          print(cur.rowcount, "record inserted.")
          mydb.close()
        `,
        outputKind: "idle",
        output: "1 record inserted.",
        explanation: "The %s placeholders are filled by the tuple val. commit() saves the new row permanently.",
      }
    },
  },
  {
    key: "fetchall",
    section: "F",
    build(ctx) {
      const rows = ctx.students.map((s) => `${s.roll} ${s.name} ${s.cls} ${markText(s.marks)}`)
      return {
        prompt: pick(ctx, [
          `Write a program to fetch and display all records from '${ctx.table}'.`,
          `Write a Python program to show all rows of the '${ctx.table}' table on the screen.`,
          `Write a program to select all students from '${ctx.table}' and print them one by one.`,
        ]),
        concept: "SELECT query and fetchall()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import mysql.connector

          mydb = mysql.connector.connect(
              host="localhost",
              user="root",
              password="your_password",
              database="${ctx.db}"
          )
          cur = mydb.cursor()
          cur.execute("SELECT * FROM ${ctx.table}")
          rows = cur.fetchall()
          print("RollNo Name Class Marks")
          for r in rows:
              print(r[0], r[1], r[2], r[3])
          mydb.close()
        `,
        outputKind: "idle",
        output: ["RollNo Name Class Marks", ...rows].join("\n"),
        explanation: "fetchall() returns all rows as a list of tuples. The for loop prints one tuple per line.",
      }
    },
  },
  {
    key: "updatemark",
    section: "F",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to update the marks of a record in '${ctx.table}' by RollNo.`,
          `Write a Python program to change the marks of a student in '${ctx.table}' using RollNo.`,
          `Write a program to update Marks in the '${ctx.table}' table for a given RollNo.`,
        ]),
        concept: "UPDATE query and commit()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import mysql.connector

          mydb = mysql.connector.connect(
              host="localhost",
              user="root",
              password="your_password",
              database="${ctx.db}"
          )
          cur = mydb.cursor()
          sql = "UPDATE ${ctx.table} SET Marks = %s WHERE RollNo = %s"
          val = (${markText(ctx.updateMark)}, ${ctx.updateRoll})
          cur.execute(sql, val)
          mydb.commit()
          print(cur.rowcount, "record(s) affected.")
          mydb.close()
        `,
        outputKind: "idle",
        output: "1 record(s) affected.",
        explanation: "The WHERE clause picks the correct roll number. commit() saves the new marks.",
      }
    },
  },
  {
    key: "connect",
    section: "F",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          `Write a program to connect to MySQL database '${ctx.db}' and verify connectivity.`,
          `Write a Python program to check whether the connection to database '${ctx.db}' is working.`,
          `Write a program to connect Python with MySQL database '${ctx.db}'.`,
        ]),
        concept: "mysql.connector.connect() and is_connected()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import mysql.connector

          try:
              mydb = mysql.connector.connect(
                  host="localhost",
                  user="root",
                  password="your_password",
                  database="${ctx.db}"
              )
              if mydb.is_connected():
                  print("Connected to MySQL successfully")
                  mydb.close()
          except mysql.connector.Error as err:
              print("Error:", err)
        `,
        outputKind: "idle",
        output: "Connected to MySQL successfully",
        explanation: "connect() opens the database. is_connected() returns True when the connection is active.",
      }
    },
  },
  {
    key: "sqlcrud",
    section: "G",
    build(ctx) {
      const deleteStudent = ctx.students.find((s) => s.cls === "XI") || ctx.students[1]
      const remaining = asciiSorted(
        ctx.students.filter((s) => s.name !== deleteStudent.name),
        (s) => s.name,
      )
      const updated = remaining.map((s) => ({ ...s, marks: s.marks + 4 }))
      const feeRows = ctx.students.map((s) => [s.roll, s.fee])
      const feeMap = new Map(ctx.students.map((s) => [s.roll, s.fee]))
      const joinRows = updated.map((s) => [s.name, s.cls, feeMap.get(s.roll)])
      const studentRows = updated.map((s) => [s.roll, s.name, s.cls, s.marks])
      const output = [
        `--- ${ctx.feeTable} ---`,
        mysqlTable(["RollNo", "Amount"], feeRows),
        "--- After UPDATE, DELETE & ORDER BY Name ---",
        mysqlTable(["RollNo", "Name", "Class", "Marks"], studentRows),
        "--- Equijoin Result ---",
        mysqlTable(["Name", "Class", "Amount"], joinRows),
      ].join("\n")
      return {
        prompt: pick(ctx, [
          `Write SQL commands to perform UPDATE, DELETE, ORDER BY, and an equijoin with '${ctx.feeTable}'.`,
          `Write SQL commands to update marks, delete a student, sort by Name and join '${ctx.table}' with '${ctx.feeTable}'.`,
          `Write SQL queries for UPDATE, DELETE, ORDER BY and equijoin on tables '${ctx.table}' and '${ctx.feeTable}'.`,
        ]),
        concept: "UPDATE, DELETE, ORDER BY and equijoin",
        codeLabel: "SQL Commands:",
        language: "SQL",
        code: dedent`
          SELECT * FROM ${ctx.feeTable};
          UPDATE ${ctx.table}
          SET Marks = Marks + 4
          WHERE Class = 'XII';
          DELETE FROM ${ctx.table} WHERE Name = '${deleteStudent.name}';
          SELECT * FROM ${ctx.table} ORDER BY Name;
          SELECT S.Name, S.Class, F.Amount
          FROM ${ctx.table} S, ${ctx.feeTable} F
          WHERE S.RollNo = F.RollNo;
        `,
        outputKind: "mysql",
        output,
        explanation: "Marks of Class XII students increase by 4, the Class XI student is deleted, rows are sorted by Name, and both tables are joined on RollNo.",
      }
    },
  },
  {
    key: "sqlcreate",
    section: "G",
    build(ctx) {
      const rows = ctx.students.map((s) => [s.roll, s.name, s.cls, s.marks])
      const inserts = ctx.students
        .map(
          (s) =>
            `INSERT INTO ${ctx.table} VALUES (${s.roll}, ${quote(s.name)}, ${quote(s.cls)}, ${markText(s.marks)});`,
        )
        .join("\n          ")
      return {
        prompt: pick(ctx, [
          `Write SQL commands to create database '${ctx.dbCap}', table '${ctx.table}', and insert 3 records.`,
          `Write SQL commands to create database '${ctx.dbCap}' with table '${ctx.table}' and add three students.`,
          `Write SQL queries to make database '${ctx.dbCap}', create table '${ctx.table}' and insert 3 rows.`,
        ]),
        concept: "CREATE DATABASE, CREATE TABLE and INSERT",
        codeLabel: "SQL Commands:",
        language: "SQL",
        code: dedent`
          CREATE DATABASE ${ctx.dbCap};
          USE ${ctx.dbCap};
          CREATE TABLE ${ctx.table} (
              RollNo INT PRIMARY KEY,
              Name VARCHAR(50),
              Class VARCHAR(10),
              Marks FLOAT
          );
          ${inserts}
          SELECT * FROM ${ctx.table};
        `,
        outputKind: "mysql",
        output: `${mysqlTable(["RollNo", "Name", "Class", "Marks"], rows)}\n3 rows in set (0.00 sec)`,
        explanation: "The database is created first, then the table is made, three rows are inserted, and SELECT shows the result.",
      }
    },
  },
]
