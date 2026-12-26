import {
  countMatches,
  countVowelsConsonants,
  dedent,
  factorial,
  fibSeries,
  meanText,
  pyDictFromList,
  pyList,
} from "./utils.mjs"

const pick = (ctx, list) => list[(ctx.id - 1) % list.length]

export const basicQuestions = [
  {
    key: "vowels",
    section: "A",
    build(ctx) {
      const { vowels, consonants } = countVowelsConsonants(ctx.sentence)
      return {
        prompt: pick(ctx, [
          "Write a program to count the number of vowels and consonants in a string.",
          "Write a program that counts vowels and consonants in a sentence entered by the user.",
          "Write a program to check how many vowels and consonants are there in a word or sentence.",
        ]),
        concept: "Loop through each character and use if-else",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          text = input("Enter a sentence: ")
          vowels = 0
          consonants = 0
          vowel_chars = "aeiouAEIOU"
          for ch in text:
              if ch.isalpha():
                  if ch in vowel_chars:
                      vowels = vowels + 1
                  else:
                      consonants = consonants + 1
          print("Total Vowels:", vowels)
          print("Total Consonants:", consonants)
        `,
        outputKind: "idle",
        output: dedent`
          Enter a sentence: ${ctx.sentence}
          Total Vowels: ${vowels}
          Total Consonants: ${consonants}
        `,
        explanation: "The loop checks every letter. Vowels increase one counter and consonants increase the other.",
      }
    },
  },
  {
    key: "maxmin",
    section: "A",
    build(ctx) {
      const total = ctx.numbers.reduce((sum, n) => sum + n, 0)
      const mean = total / ctx.numbers.length
      return {
        prompt: pick(ctx, [
          "Write a program to find the maximum, minimum, and mean of a list without using built-in functions.",
          "Write a program to print the largest, smallest and average value of a list using only loops.",
          "Write a program to find max, min and mean of the given list without using max(), min() or sum().",
        ]),
        concept: "List loop with running total",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          numbers = ${pyList(ctx.numbers)}
          max_val = numbers[0]
          min_val = numbers[0]
          total = 0
          count = 0
          for n in numbers:
              if n > max_val:
                  max_val = n
              if n < min_val:
                  min_val = n
              total = total + n
              count = count + 1
          mean_val = total / count
          print("List:", numbers)
          print("Maximum:", max_val)
          print("Minimum:", min_val)
          print("Mean:", mean_val)
        `,
        outputKind: "idle",
        output: dedent`
          List: ${pyList(ctx.numbers)}
          Maximum: ${Math.max(...ctx.numbers)}
          Minimum: ${Math.min(...ctx.numbers)}
          Mean: ${meanText(mean)}
        `,
        explanation: "One loop keeps track of the biggest number, smallest number, total and count. Then mean is total / count.",
      }
    },
  },
  {
    key: "freq",
    section: "A",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to count the frequency of each element in a list using a dictionary.",
          "Write a program to store how many times every number appears in a list using a dictionary.",
          "Write a program to count repeated elements of a list with the help of a dictionary.",
        ]),
        concept: "Dictionary as a counter",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          numbers = ${pyList(ctx.freqList)}
          freq = {}
          for n in numbers:
              if n in freq:
                  freq[n] = freq[n] + 1
              else:
                  freq[n] = 1
          print("Frequency:", freq)
        `,
        outputKind: "idle",
        output: `Frequency: ${pyDictFromList(ctx.freqList)}`,
        explanation: "If the number is already in the dictionary, its count goes up by one. Otherwise it is added with count 1.",
      }
    },
  },
  {
    key: "palindrome",
    section: "A",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program to check if a given string is a palindrome or not.",
          "Write a program to check whether a word entered by the user reads the same forwards and backwards.",
          "Write a program to test if a string is a palindrome.",
        ]),
        concept: "Compare a string with its reverse",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          s = input("Enter a word: ")
          rev = s[::-1]
          if s == rev:
              print(s, "is a palindrome")
          else:
              print(s, "is not a palindrome")
        `,
        outputKind: "idle",
        output: dedent`
          Enter a word: ${ctx.palindrome}
          ${ctx.palindrome} is a palindrome
        `,
        explanation: "The slice s[::-1] makes a reversed copy. If both strings are same, the word is a palindrome.",
      }
    },
  },
  {
    key: "dice",
    section: "B",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program using the random module to simulate a dice roll.",
          "Write a program that rolls a dice once using the random module and prints the number.",
          "Write a program to generate a random dice number between 1 and 6.",
        ]),
        concept: "random.randint()",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          import random
          input("Press Enter to roll the dice...")
          number = random.randint(1, 6)
          print("You got:", number)
        `,
        outputKind: "idle",
        output: dedent`
          Press Enter to roll the dice...
          You got: ${ctx.diceValue}
        `,
        explanation: "random.randint(1, 6) gives any integer from 1 to 6. The output may change every time you run it.",
      }
    },
  },
  {
    key: "factorial",
    section: "B",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a function to calculate the factorial of a number using recursion.",
          "Write a recursive function that returns the factorial of a given number.",
          "Write a program to find factorial of a number with a recursive function.",
        ]),
        concept: "Recursion and base case",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          def factorial(n):
              if n == 0 or n == 1:
                  return 1
              return n * factorial(n - 1)

          num = int(input("Enter a number: "))
          if num < 0:
              print("Factorial is not defined for negative numbers")
          else:
              print("Factorial of", num, "is", factorial(num))
        `,
        outputKind: "idle",
        output: dedent`
          Enter a number: ${ctx.factorialN}
          Factorial of ${ctx.factorialN} is ${factorial(ctx.factorialN)}
        `,
        explanation: "The function calls itself with n - 1 and stops when n becomes 0 or 1.",
      }
    },
  },
  {
    key: "fibonacci",
    section: "B",
    build(ctx) {
      return {
        prompt: pick(ctx, [
          "Write a program using a function to print the Fibonacci series up to N terms.",
          "Write a program with a function that prints the first N Fibonacci numbers.",
          "Write a function to display a Fibonacci series of N terms.",
        ]),
        concept: "Function with a loop",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          def fibonacci(n):
              a = 0
              b = 1
              for i in range(n):
                  print(a, end=" ")
                  c = a + b
                  a = b
                  b = c
              print()

          terms = int(input("How many terms? "))
          fibonacci(terms)
        `,
        outputKind: "idle",
        output: dedent`
          How many terms? ${ctx.fibN}
          ${fibSeries(ctx.fibN)}
        `,
        explanation: "The next term is the sum of the previous two terms. The loop runs N times.",
      }
    },
  },
  {
    key: "exception",
    section: "H",
    build(ctx) {
      const zero = ctx.exceptionDen === 0
      return {
        prompt: pick(ctx, [
          "Write a program to demonstrate Exception Handling using try, except, else, and finally.",
          "Write a program that handles division errors using try, except, else and finally.",
          "Write a program to show try, except, else and finally with a division example.",
        ]),
        concept: "try, except, else and finally",
        codeLabel: "Code (Python):",
        language: "Python",
        code: dedent`
          try:
              num = int(input("Enter numerator: "))
              den = int(input("Enter denominator: "))
              result = num / den
          except ValueError:
              print("Please enter valid integers")
          except ZeroDivisionError:
              print("Cannot divide by zero")
          else:
              print("Result is:", result)
          finally:
              print("Execution completed")
        `,
        outputKind: "idle",
        output: zero
          ? dedent`
              Enter numerator: ${ctx.exceptionNum}
              Enter denominator: 0
              Cannot divide by zero
              Execution completed
            `
          : dedent`
              Enter numerator: ${ctx.exceptionNum}
              Enter denominator: ${ctx.exceptionDen}
              Result is: ${(ctx.exceptionNum / ctx.exceptionDen).toFixed(1)}
              Execution completed
            `,
        explanation: zero
          ? "Dividing by zero jumps to the except block. The finally block always runs."
          : "No error occurs, so the else block runs. The finally block always runs.",
      }
    },
  },
  {
    key: "wordcount",
    section: "H",
    build(ctx) {
      const count = countMatches(ctx.wordSentence, ctx.wordTarget)
      return {
        prompt: pick(ctx, [
          `Write a program to count how many times '${ctx.wordTarget}' appears in ${ctx.wordFile}.`,
          `Write a program to read ${ctx.wordFile} and count the occurrences of the word '${ctx.wordTarget}'.`,
          `Write a program that counts the word '${ctx.wordTarget}' in ${ctx.wordFile}.`,
        ]),
        concept: "Read a file and compare each word",
        codeLabel: "Code (Python):",
        language: "Python",
        fileSample: { name: ctx.wordFile, text: ctx.wordSentence },
        code: dedent`
          target = "${ctx.wordTarget}"
          count = 0
          f = open("${ctx.wordFile}", "r")
          text = f.read()
          words = text.split()
          for word in words:
              if word.lower() == target:
                  count = count + 1
          f.close()
          print("The word", target, "appears", count, "times")
        `,
        outputKind: "idle",
        output: `The word ${ctx.wordTarget} appears ${count} times`,
        explanation: "The file text is split into a list of words. Every matching word increases the counter by one.",
      }
    },
  },
]
