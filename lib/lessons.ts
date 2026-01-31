export interface Lesson {
  id: string;
  title: string;
  content: string;
  initialCode: string;
  exercise: {
    instruction: string;
    placeholder: string;
    validationId: string;
  };
}

export const lessons: Lesson[] = [
  {
    id: "print",
    title: "The Print Statement",
    content: `In Python, we use the \`print()\` function to show text on the screen. It's like telling the computer to speak!

Example:
\`\`\`python
print("Hello, Python!")
\`\`\`

Try it out in the editor!`,
    initialCode: 'print("You are welcome to PYTHON PROGRAMMING class.")',
    exercise: {
      instruction: "Write a program that prints your school's name.",
      placeholder: '# Write your school name here\nprint("My School Name")',
      validationId: "print_school"
    }
  },
  {
    id: "input",
    title: "The Input Statement",
    content: `Sometimes we want to ask the user for information. We use the \`input()\` function for this.

Example:
\`\`\`python
name = input("What is your name? ")
print("Hello", name)
\`\`\`

When you run this, a box will appear for you to type your answer.`,
    initialCode: 'input("What is your name: ")',
    exercise: {
      instruction: "Ask the user for their favorite color and print it.",
      placeholder: 'color = input("What is your favorite color? ")\nprint(color)',
      validationId: "input_color"
    }
  },
  {
    id: "variables",
    title: "Variables & Data Types",
    content: `Variables are like boxes where we store information. We give them a name and put a value inside.

Python has different types of data:
- **String**: Text, like \`"Bolaji"\`
- **Integer**: Whole numbers, like \`12\`
- **Float**: Decimal numbers, like \`12.5\`
- **Boolean**: True or False values, like \`True\`

Example:
\`\`\`python
age = 15
name = "Alice"
is_student = True
\`\`\``,
    initialCode: 'first_name = "Bolaji"\nage = 12\nprint(first_name)\nprint(age)',
    exercise: {
      instruction: "Store your age in a variable called 'my_age' and print it.",
      placeholder: 'my_age = 15\nprint(my_age)',
      validationId: "variable_age"
    }
  },
  {
    id: "conversion",
    title: "Type Conversion",
    content: `Sometimes we need to change data from one type to another.
For example, \`input()\` always gives us a **String**. If we want to do math with it, we must change it to an **Integer** using \`int()\`.

Example:
\`\`\`python
num_str = "10"
num_int = int(num_str)
print(num_int + 5) # This works!
\`\`\``,
    initialCode: 'breadth = input("Enter the breadth: ")\nbreadth = int(breadth)\nprint("The value is", breadth)',
    exercise: {
      instruction: "Ask the user for a number, convert it to an integer, and print double that number.",
      placeholder: 'num = input("Enter a number: ")\nnum = int(num)\nprint(num * 2)',
      validationId: "type_conversion"
    }
  },
  {
    id: "concatenation",
    title: "Concatenation",
    content: `Concatenation means joining two or more strings together using the \`+\` operator.
Remember to add a space \`" "\` if you want a space between words!

Example:
\`\`\`python
first = "Taiwo"
last = "Alofe"
full = first + " " + last
print(full)
\`\`\``,
    initialCode: 'FIRST_NAME = "Taiwo"\nlast_name = "Alofe"\nfull_name = FIRST_NAME + " " + last_name\nprint(full_name)',
    exercise: {
      instruction: "Create two variables, 'greeting' and 'name', and concatenate them with a space to print a full message.",
      placeholder: 'greeting = "Hello"\nname = "Student"\nprint(greeting + " " + name)',
      validationId: "concatenation_msg"
    }
  },
  {
    id: "conditionals",
    title: "Control Structures: If-Else",
    content: `Control structures help our program make decisions. An \`if\` statement runs code only if a condition is true.
If the condition is false, the \`else\` block runs.

Example:
\`\`\`python
age = 20
if age >= 18:
    print("You are eligible to vote")
else:
    print("You are not eligible to vote")
\`\`\``,
    initialCode: 'age = 14\nif age >= 18:\n    print("Eligible")\nelse:\n    print("Not eligible")',
    exercise: {
      instruction: "Check if a number stored in a variable 'num' is positive (greater than 0) or negative. Print 'Positive' or 'Negative'.",
      placeholder: 'num = 5\nif num > 0:\n    print("Positive")\nelse:\n    print("Negative")',
      validationId: "conditional_check"
    }
  },
  {
    id: "for_loops",
    title: "Loops: For Loop",
    content: `Loops allow us to repeat code. A \`for\` loop is used when we know how many times we want to repeat.
The \`range(start, end, step)\` function is very useful here.

Example:
\`\`\`python
for i in range(1, 6): # Prints 1 to 5
    print(i)
\`\`\``,
    initialCode: 'for i in range(1, 13, 1):\n    print(i)',
    exercise: {
      instruction: "Print numbers from 1 to 10 using a for loop.",
      placeholder: 'for i in range(1, 11):\n    print(i)',
      validationId: "for_loop_10"
    }
  },
  {
    id: "while_loops",
    title: "Loops: While Loop",
    content: `A \`while\` loop repeats as long as a condition is True.
Be careful! If the condition never becomes False, the loop will run forever!

Example:
\`\`\`python
count = 0
while count < 3:
    print("Hello")
    count = count + 1
\`\`\``,
    initialCode: 'number = 0\nwhile number <= 5:\n    print("LOOP")\n    number = number + 1',
    exercise: {
      instruction: "Create a while loop that prints 'Running' 4 times.",
      placeholder: 'count = 0\nwhile count < 4:\n    print("Running")\n    count = count + 1',
      validationId: "while_loop_4"
    }
  }
];
