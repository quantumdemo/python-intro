export interface ValidationResult {
  success: boolean;
  message: string;
}

export type Validator = (code: string, output: string) => ValidationResult;

export const validators: Record<string, Validator> = {
  print_school: (_code, output) => {
    const lines = output.trim().split('\n');
    if (lines.length > 0 && lines[0].length > 2) {
      return { success: true, message: "Great job! You printed your school name." };
    }
    return { success: false, message: "Try printing your school name using print()." };
  },

  input_color: (code, output) => {
    if (code.includes('input(') && output.trim().length > 0) {
      return { success: true, message: "Awesome! You used input() to get the color." };
    }
    return { success: false, message: "Make sure to use input() and then print() the result." };
  },

  variable_age: (code, output) => {
    if (code.includes('my_age =') && output.match(/\d+/)) {
      return { success: true, message: "Perfect! You stored your age in 'my_age'." };
    }
    return { success: false, message: "Did you name your variable 'my_age' and print it?" };
  },

  type_conversion: (code, _output) => {
    if (code.includes('int(') && code.includes('* 2')) {
      return { success: true, message: "Excellent! You converted the string to an integer." };
    }
    return { success: false, message: "Don't forget to use int() to convert the input!" };
  },

  concatenation_msg: (code, _output) => {
    if (code.includes('+ " " +') || code.includes("+ ' ' +")) {
      return { success: true, message: "Well done! You joined the strings with a space." };
    }
    return { success: false, message: "Try using + to join your greeting and name variables." };
  },

  conditional_check: (code, output) => {
    if (code.includes('if') && code.includes('else')) {
      const isPositive = output.toLowerCase().includes('positive');
      const isNegative = output.toLowerCase().includes('negative');
      if (isPositive || isNegative) {
        return { success: true, message: "Correct! Your program can make decisions." };
      }
    }
    return { success: false, message: "Use an if-else statement to check the number." };
  },

  for_loop_10: (code, output) => {
    const numbers = output.match(/\d+/g);
    if (code.includes('for') && numbers && numbers.length >= 10) {
      return { success: true, message: "Fantastic! You used a for loop to count." };
    }
    return { success: false, message: "Try using for i in range(1, 11):" };
  },

  while_loop_4: (code, output) => {
    const matches = (output.match(/Running/gi) || []).length;
    if (code.includes('while') && matches === 4) {
      return { success: true, message: "Great! You mastered the while loop." };
    }
    return { success: false, message: "Make sure it prints 'Running' exactly 4 times." };
  }
};
