export interface Lesson {
  title: string;
  explanation: string;
  code: string;
  exercise: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate';
  duration: string;
  lessonCount: number;
  lessons: Lesson[];
}

export const COURSES: Course[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Learn how websites work and create responsive pages with HTML, CSS and JavaScript.',
    level: 'Beginner',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. HTML foundations',
        explanation:
          'HTML provides the structure of every web page using semantic elements like headings, paragraphs, links and sections.',
        code: '<section>\n  <h1>Hello, SkillBridge!</h1>\n  <p>My first semantic web page.</p>\n</section>',
        exercise: 'Create a simple bio section with your name, a short paragraph and a link.',
      },
      {
        title: '2. Styling with CSS',
        explanation:
          'CSS controls layout, spacing, typography and colour so pages stay readable across screen sizes.',
        code: '.card {\n  padding: 24px;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n}',
        exercise: 'Style a profile card with padding, a subtle border and clean typography.',
      },
      {
        title: '3. JavaScript fundamentals',
        explanation:
          'JavaScript adds behaviour. Start with variables, data types, conditions, loops and functions.',
        code: 'const name = "Learner";\nfunction greet(user) {\n  return `Hello, ${user}!`;\n}\nconsole.log(greet(name));',
        exercise: 'Write a function that adds two numbers and displays the result.',
      },
      {
        title: '4. DOM and events',
        explanation:
          'The DOM lets JavaScript read and update page elements. Events respond to clicks, typing and form submissions.',
        code: 'document.querySelector("button")\n  .addEventListener("click", () => {\n    document.querySelector("h1").textContent = "You clicked!";\n  });',
        exercise: 'Add a button that changes a heading when clicked.',
      },
      {
        title: '5. Responsive mini project',
        explanation:
          'Combine HTML, CSS and JavaScript to build a responsive profile or landing page. Test it on mobile and desktop.',
        code: '<meta name="viewport" content="width=device-width, initial-scale=1">',
        exercise: 'Build a one-page portfolio with About, Skills and Contact sections.',
      },
    ],
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    description:
      'Build a strong coding foundation with Python basics, problem-solving and mini projects.',
    level: 'Beginner',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. Python introduction',
        explanation:
          'Python is a readable, general-purpose programming language. Learn how to run a script and print output.',
        code: 'print("Hello, SkillBridge!")\nname = "Learner"\nprint(name)',
        exercise: 'Print your name, course and a short goal.',
      },
      {
        title: '2. Variables and data types',
        explanation:
          'Variables store values. Common types include int, float, str and bool. Use input() to collect information.',
        code: 'name = input("Enter your name: ")\nage = int(input("Enter age: "))\nprint(name, age)',
        exercise: 'Ask for two numbers and print their sum.',
      },
      {
        title: '3. Conditions and loops',
        explanation:
          'Use if/elif/else to make decisions. for and while loops repeat instructions.',
        code: 'for number in range(1, 6):\n    print(number)\n\nif 8 % 2 == 0:\n    print("Even")',
        exercise: 'Print numbers from 1 to 20 and identify even numbers.',
      },
      {
        title: '4. Functions and collections',
        explanation:
          'Functions organize reusable logic. Lists and dictionaries store groups of related data.',
        code: 'def square(value):\n    return value * value\n\nskills = ["Python", "HTML", "SQL"]\nprint(square(5))\nprint(skills)',
        exercise: 'Create a function that finds the largest of two numbers.',
      },
      {
        title: '5. Mini project',
        explanation:
          'Use your fundamentals to create a small command-line program such as a quiz, calculator or to-do list.',
        code: 'tasks = []\ntasks.append("Practice Python")\nfor task in tasks:\n    print("-", task)',
        exercise: 'Build a simple menu-driven to-do list.',
      },
    ],
  },
  {
    id: 'java-programming',
    title: 'Java Programming',
    description:
      'Understand object-oriented programming, core Java concepts and collections.',
    level: 'Beginner',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. Java basics',
        explanation:
          'Java programs are built from classes. Learn the main method, statements, variables and primitive data types.',
        code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, SkillBridge!");\n  }\n}',
        exercise: 'Create a Java program that prints your name and department.',
      },
      {
        title: '2. Conditions and loops',
        explanation:
          'Use if/else and switch for decisions, and for/while loops for repetition.',
        code: 'for (int i = 1; i <= 5; i++) {\n  System.out.println(i);\n}',
        exercise: 'Write a program to check whether a number is even or odd.',
      },
      {
        title: '3. Object-oriented programming',
        explanation:
          'Classes define structure and objects are instances. Learn constructors, fields and methods.',
        code: 'class Student {\n  String name;\n  Student(String n) { name = n; }\n  void show() { System.out.println(name); }\n}',
        exercise: 'Create a Student class with name and USN fields.',
      },
      {
        title: '4. Inheritance and exceptions',
        explanation:
          'Inheritance reuses class behaviour. Exception handling helps programs respond to runtime errors.',
        code: 'try {\n  int result = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println("Cannot divide by zero");\n}',
        exercise: 'Handle invalid input using try/catch.',
      },
      {
        title: '5. Collections mini project',
        explanation:
          'ArrayList stores a resizable collection. Use loops and methods to manage the data.',
        code: 'import java.util.ArrayList;\nArrayList<String> skills = new ArrayList<>();\nskills.add("Java");\nskills.add("SQL");\nSystem.out.println(skills);',
        exercise: 'Create a small student list using ArrayList.',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description:
      'Discover AI fundamentals, machine learning concepts and real-world applications.',
    level: 'Intermediate',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. What is AI?',
        explanation:
          'Artificial Intelligence describes systems designed to perform tasks that usually require human-like reasoning, perception or language understanding.',
        code: 'Examples: recommendation systems, voice assistants, image recognition and translation.',
        exercise: 'Find three AI applications you use in daily life and describe their purpose.',
      },
      {
        title: '2. Machine learning basics',
        explanation:
          'Machine learning is a branch of AI where models learn patterns from examples. Common types include supervised, unsupervised and reinforcement learning.',
        code: 'Training data -> Learning algorithm -> Model -> Prediction',
        exercise: 'Classify examples as regression or classification problems.',
      },
      {
        title: '3. Data and features',
        explanation:
          'Data quality matters. Features are input variables used by a model; labels are the outcomes in supervised learning.',
        code: 'Example features: house size, location and age.\nLabel: house price.',
        exercise: 'Suggest useful features for a model that predicts student study outcomes.',
      },
      {
        title: '4. Model evaluation and responsible AI',
        explanation:
          'Evaluate models with suitable metrics and test data. Consider fairness, privacy, transparency and possible errors.',
        code: 'Classification metrics include accuracy, precision, recall and F1-score.',
        exercise: 'Explain why high accuracy alone may not be enough for a medical screening model.',
      },
      {
        title: '5. AI mini project plan',
        explanation:
          'Choose a small problem, collect permitted data, prepare it, select a baseline model, evaluate results and document limitations.',
        code: 'Problem -> Data -> Preparation -> Model -> Evaluation -> Improvements',
        exercise: 'Write a one-page plan for a simple spam-message classifier.',
      },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    description:
      'Turn data into insights with data analysis, visualization and basic statistics.',
    level: 'Beginner',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. Introduction to data science',
        explanation:
          'Data science combines statistics, programming and domain knowledge to extract useful insights from data.',
        code: 'Typical workflow: ask a question, collect data, clean it, explore it and communicate findings.',
        exercise: 'Choose a question that could be answered using a small survey.',
      },
      {
        title: '2. Working with data',
        explanation:
          'Data can be tabular, text, image or time-series data. Learn rows, columns, data types and missing values.',
        code: 'import pandas as pd\ndf = pd.DataFrame({"score": [78, 85, 91]})\nprint(df.describe())',
        exercise: 'Create a small table of five values and calculate its average.',
      },
      {
        title: '3. Data cleaning and exploration',
        explanation:
          'Check missing values, duplicates, inconsistent labels and unusual values before analysis.',
        code: 'df.isna().sum()\ndf.drop_duplicates()\ndf.head()',
        exercise: 'List three data-quality problems that could affect a student survey.',
      },
      {
        title: '4. Visualization and statistics',
        explanation:
          'Charts reveal patterns. Bar charts compare categories, line charts show trends and histograms show distributions.',
        code: 'import matplotlib.pyplot as plt\nvalues = [60, 75, 80, 90]\nplt.plot(values)\nplt.show()',
        exercise: 'Choose an appropriate chart for monthly website visitors and explain why.',
      },
      {
        title: '5. Mini analysis project',
        explanation:
          'Use a small public or self-collected dataset to answer a focused question. Explain the method and limitations.',
        code: 'Question -> Dataset -> Cleaning -> Analysis -> Visualization -> Conclusion',
        exercise: 'Prepare a short report on a small dataset with one chart and two findings.',
      },
    ],
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description:
      'Learn cloud concepts, deployment basics, storage and modern cloud services.',
    level: 'Beginner',
    duration: 'Self-paced',
    lessonCount: 5,
    lessons: [
      {
        title: '1. Cloud computing basics',
        explanation:
          'Cloud computing provides computing resources such as servers, storage and databases over a network on demand.',
        code: 'Service models: IaaS, PaaS and SaaS.\nDeployment models: public, private and hybrid cloud.',
        exercise: 'Give one real-world example of IaaS, PaaS and SaaS.',
      },
      {
        title: '2. Core cloud services',
        explanation:
          'Cloud platforms provide compute, storage, networking, databases, identity and monitoring services.',
        code: 'Application -> Compute service -> Database / Object storage',
        exercise: 'Sketch a simple architecture for a student portfolio website.',
      },
      {
        title: '3. Virtualization and containers',
        explanation:
          'Virtual machines virtualize hardware. Containers package an application and its dependencies in a lightweight isolated environment.',
        code: 'docker build -t my-app .\ndocker run -p 3000:3000 my-app',
        exercise: 'Explain one difference between a virtual machine and a container.',
      },
      {
        title: '4. Deployment and security',
        explanation:
          'Deployments publish an application. Good practice includes least-privilege access, secure secrets, backups and updates.',
        code: 'Code -> Build -> Test -> Deploy -> Monitor',
        exercise: 'Make a checklist of five security practices for a cloud-hosted project.',
      },
      {
        title: '5. Mini cloud project',
        explanation:
          'Plan and deploy a small static site or web application. Monitor availability and document the architecture and costs.',
        code: 'Git repository -> Hosting -> Domain -> Logs / Monitoring',
        exercise: 'Draw a simple deployment workflow for a portfolio website.',
      },
    ],
  },
];
