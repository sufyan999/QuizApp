import { collection, doc, writeBatch } from "firebase/firestore";
import { db } from "../../firebaseConfig";

// Keep your existing data array exactly as is...
const quizData = [
  // ... (Your existing Python, Web Dev, Graphic Design objects) ...
  {
    subject: "Python",
    icon: "logo-python", 
    questions: [
      { question: "What acts as the entry point for a Python script?", options: ["main()", "__init__", "__name__ == '__main__'", "start()"], correct: "__name__ == '__main__'" },
      { question: "Which keyword is used to define a function?", options: ["func", "define", "def", "function"], correct: "def" },
      { question: "What data type is [1, 2, 3]?", options: ["Tuple", "List", "Dictionary", "Set"], correct: "List" },
      { question: "How do you start a comment in Python?", options: ["//", "/*", "#", "--"], correct: "#" },
      { question: "Which library is used for data analysis?", options: ["Pandas", "Requests", "Flask", "PyGame"], correct: "Pandas" }
    ]
  },
  {
    subject: "Web Development",
    icon: "globe-outline",
    questions: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Maker Line", "Hyper Tool Multi Language", "None"], correct: "Hyper Text Markup Language" },
      { question: "Which tag is used for the largest heading?", options: ["<h6>", "<head>", "<h1>", "<header>"], correct: "<h1>" },
      { question: "Which CSS property changes text color?", options: ["text-color", "font-color", "color", "background"], correct: "color" },
      { question: "Which language runs in the browser?", options: ["Java", "Python", "JavaScript", "C++"], correct: "JavaScript" },
      { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Mode", "Digital Ordinance Model", "Desktop Orientation Module"], correct: "Document Object Model" }
    ]
  },
  {
    subject: "Graphic Design",
    icon: "color-palette-outline",
    questions: [
      { question: "Which color mode is used for printing?", options: ["RGB", "CMYK", "HEX", "HSB"], correct: "CMYK" },
      { question: "What does 'DPI' stand for?", options: ["Dots Per Inch", "Digital Pixel Interface", "Design Point Index", "Direct Print Image"], correct: "Dots Per Inch" },
      { question: "Which tool is best for vector graphics?", options: ["Photoshop", "Illustrator", "Premiere", "Lightroom"], correct: "Illustrator" },
      { question: "What is the opposite of 'warm' colors?", options: ["Dark colors", "Cool colors", "Bright colors", "Pastel colors"], correct: "Cool colors" },
      { question: "Which file format supports transparency?", options: ["JPG", "PNG", "JPEG", "BMP"], correct: "PNG" }
    ]
  },
  {
    subject: "Angular",
    icon: "logo-angular",
    questions: [
      { question: "Angular is a framework based on which language?", options: ["JavaScript", "TypeScript", "Java", "C#"], correct: "TypeScript" },
      { question: "Which decorator defines a Component?", options: ["@Component", "@Module", "@Injectable", "@Directive"], correct: "@Component" },
      { question: "What is used for data binding in Angular?", options: ["{{ }}", "[[ ]]", "(( ))", "|| ||"], correct: "{{ }}" },
      { question: "Which CLI command creates a new component?", options: ["ng g c", "ng new component", "ng add comp", "ng create"], correct: "ng g c" },
      { question: "What are 'Services' used for?", options: ["Styling", "Data sharing & Logic", "Routing", "HTML templates"], correct: "Data sharing & Logic" }
    ]
  },
  {
    subject: "UI/UX Design", 
    icon: "shapes-outline",
    questions: [
      { question: "What does UX stand for?", options: ["User Experience", "User Example", "Unity Xylophone", "Ultra Xerox"], correct: "User Experience" },
      { question: "Which tool is industry standard for UI Design?", options: ["Figma", "Paint", "Word", "Excel"], correct: "Figma" },
      { question: "What is a 'Wireframe'?", options: ["Final Design", "Low-fidelity Blueprint", "Code Structure", "Color Palette"], correct: "Low-fidelity Blueprint" },
      { question: "What is 'White Space'?", options: ["Empty screen area", "White colored text", "A bug", "Loading screen"], correct: "Empty screen area" },
      { question: "Which comes first in the design process?", options: ["Testing", "Research", "Coding", "Visual Design"], correct: "Research" }
    ]
  },
  {
    subject: "C++",
    icon: "code-slash-outline",
    questions: [
      { question: "C++ is an extension of which language?", options: ["C", "Java", "Python", "Basic"], correct: "C" },
      { question: "Which operator is used for output?", options: ["cin >>", "cout <<", "print()", "echo"], correct: "cout <<" },
      { question: "What symbol ends every C++ statement?", options: [".", ":", ";", ","], correct: ";" },
      { question: "Which loop guarantees execution at least once?", options: ["for", "while", "do-while", "foreach"], correct: "do-while" },
      { question: "What file extension do C++ files use?", options: [".cp", ".cpp", ".cplus", ".cxx"], correct: ".cpp" }
    ]
  }
];

export const uploadQuizData = async () => {
  try {
    const batch = writeBatch(db);

    quizData.forEach((item) => {
      // 1. FIX: Sanitized ID (replace "/" with "-")
      // This turns "UI/UX Design" into "UI-UX-Design" for the ID, preventing the error.
      const safeId = item.subject.replace(/\//g, "-");

      const subjectRef = doc(db, "quizzes", safeId);
      
      // We still save the original string "UI/UX Design" as the Title so it looks correct in the app
      batch.set(subjectRef, { title: item.subject, icon: item.icon });

      item.questions.forEach((q, index) => {
        const qRef = doc(collection(subjectRef, "questions"), `q${index + 1}`);
        batch.set(qRef, q);
      });
    });

    await batch.commit();
    console.log("Quiz Data Uploaded Successfully!");
    alert("Success! All subjects uploaded safely.");
  } catch (error) {
    console.error("Error uploading data:", error);
    alert("Error Uploading Data: ");
  }
};