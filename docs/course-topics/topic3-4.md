INLINE STYLING FOR REACT ELEMENTS 

React Components 

Objectives 
By the end of this lesson, students will be able to: 
- Apply inline styles in React using the style prop. 
- Dynamically style React elements using JavaScript expressions. 
- Create reusable, styled components using inline styles. 
- Pass styling props to child components to control styles externally. 
- Understand the differences between inline styling and other styling techniques like external CSS, CSS Modules, and styled-components. 


WHAT IS INLINE STYLING? 

Inline styling in React is similar to inline CSS in HTML but with a twist: React uses JavaScript objects instead of strings for styling. 
This allows you to write actual JavaScript logic directly inside your styles. 

Syntax for Inline Styling 
const element = <h1 style={{ color: "red", fontSize: "24px" }}>Hello, Inline Styles!</h1>; 

import React from 'react'; 
function StyledHeader() { 
  const headerStyle = { 
    color: 'blue', 
    backgroundColor: 'lightgray', 
    padding: '10px', 
    borderRadius: '5px', 
    textAlign: 'center', 
  }; 
  return <h1 style={headerStyle}>This is a styled header!</h1>; 
} 
export default StyledHeader; 

Styles are written in camelCase, not kebab-case: 
- font-size becomes fontSize 
- background-color becomes backgroundColor 

Advantages: 
- Scoped styles (applies only to that element). 
- Dynamic styles using JavaScript logic (e.g., ternary operators). 
- Quick for small components. 

Disadvantages: 
- Difficult to maintain for large projects. 
- No direct support for pseudo-classes like :hover, :focus, or media queries. 
- Inline styles can't use CSS preprocessors like SASS/SCSS. 


DYNAMIC INLINE STYLING WITH JAVASCRIPT 

Applying Dynamic Styles 
One of the biggest benefits of using inline styles in React is how easily you can make them dynamic. 

const isError = true; 
const styles = { 
  color: isError ? "red" : "green", 
  fontSize: "20px", 
}; 
const element = <h1 style={styles}>Dynamic Styling</h1>; 

We used a ternary operator to change the color based on the value of isError. 
You can also use functions or external variables to adjust styling dynamically. 

import React from 'react'; 
function StyledHeader() { 
  const headerStyle = { 
    color: 'blue', 
    backgroundColor: 'lightgray', 
    padding: '10px', 
    borderRadius: '5px', 
    textAlign: 'center', 
  }; 
  return <h1 style={headerStyle}>This is a styled header!</h1>; 
}

function DynamicStyledText() { 
  const isError = true; 
  const styles = { 
    color: isError ? 'red': 'green', 
    fontSize: '20px', 
    textAlign: 'center', 
  }; 
  return <h2 style={styles}>Dynamic Styling</h2>; 
} 

export default function App() { 
  return ( 
    <div> 
      <StyledHeader /> 
      <DynamicStyledText /> 
    </div> 
  ); 
} 


DYNAMIC TOGGLE BUTTON 

import React, { useState } from 'react'; 
function ToggleButton() { 
  const [isActive, setIsActive] = useState(false); 
  const buttonStyle = { 
    backgroundColor: isActive ? "purple" : "gray", 
    padding: "10px 15px", 
    color: "white", 
    border: "none", 
    borderRadius: "5px", 
    cursor: "pointer", 
    fontSize: "16px", 
  }; 
  return ( 
    <button style={buttonStyle} onClick={() => setIsActive(!isActive)}> 
      {isActive ? "Active" : "Inactive"} 
    </button> 
  ); 
} 

function App() { 
  return ( 
    <div style={{ textAlign: "center", marginTop: "50px" }}> 
      <h1>Dynamic Toggle Button</h1> 
      <ToggleButton /> 
    </div> 
  ); 
} 
export default App; 


STYLING REACT COMPONENTS WITH INLINE STYLES 

Custom Button 

import React from 'react'; 
// Reusable Button Component
function Button({ color, text }) { 
  const buttonStyle = { 
    backgroundColor: color, 
    padding: "10px 20px", 
    border: "none", 
    borderRadius: "5px", 
    color: "white", 
    cursor: "pointer", 
    margin: "5px", 
  }; 
  return <button style={buttonStyle}>{text}</button>; 
}; 

// Export App properly 
const App = () => ( 
  <div style={{ textAlign: "center", marginTop: "50px" }}> 
    <h1>Reusable Buttons</h1> 
    <Button color="blue" text="Click Me" /> 
    <Button color="green" text="Submit" /> 
  </div> 
); 
export default App; 

The Button component is now reusable. 
We control its color and text from the parent. 
This approach is useful for creating a component library. 


PASSING STYLING PROPS TO CHILD COMPONENTS 

Card Component 
It is a functional component. 
Card(props: object): JSX.Element 
This denotes a public function named Card which: Accepts a props object as an argument. 
Returns a JSX element (the rendered output in React). 

import React from "react"; 
import ReactDOM from "react-dom/client"; 

// Card Component 
function Card({ backgroundColor, children }) { 
  const cardStyle = { 
    backgroundColor, 
    padding: "20px", 
    borderRadius: "10px", 
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", 
  }; 
  return <div style={cardStyle}>{children}</div>; 
} 

// Main App Component 
export default function App() { 
  return ( 
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}> 
      <h1>Card Example</h1> 
      <Card backgroundColor="#f0f8ff"> 
        <h2>Hello from Card</h2> 
        <p>This is a simple reusable Card component with custom background color.</p> 
      </Card> 
    </div> 
  ); 
} 

// Render to the DOM 
const root = ReactDOM.createRoot(document.getElementById("root")); 
root.render(<App />); 


Passing Complete Style Object as Props 

import React from "react"; 
import ReactDOM from "react-dom/client"; 

// Custom Box Component 
function CustomBox({ customStyle, children }) { 
  return <div style={customStyle}>{children}</div>; 
} 

// Styles object 
const boxStyles = { 
  border: "1px solid black", 
  padding: "15px", 
  borderRadius: "5px", 
}; 

// App Component 
export default function App() { // Added 'export default' here 
  return ( 
    <div style={{ padding: "20px" }}> 
      <CustomBox customStyle={boxStyles}> 
        <h2>This box accepts full styles via props!</h2> 
      </CustomBox> 
    </div> 
  ); 
} 

// Render to DOM 
const root = ReactDOM.createRoot(document.getElementById("root")); 
root.render(<App />); 


INLINE STYLES VS EXTERNAL CSS 

- Syntax: JavaScript object (Inline Styles) | CSS file (External CSS). 
- Scope: Single React element (Inline Styles) | Global or component-wide (External CSS). 
- Dynamic styling: Easy via JS expressions (Inline Styles) | Requires CSS class toggling (External CSS). 
- Pseudo-classes (:hover, etc.): Limited support (Inline Styles) | Full support (External CSS). 
- Media queries: Not supported directly (Inline Styles) | Supported (External CSS). 
- Reusability: Limited (Inline Styles) | High with CSS classes (External CSS). 


ACTIVITY 
Create two reusable components: 
1. AlertBox - Changes background color based on type prop (success, error, warning). 
2. ProfileCard - Accepts a customStyle prop to fully control card appearance. 


JAVASCRIPT ES6 (IMPORT, EXPORT AND MODULES) AND REACT PROPS 

Why do you think modern web development emphasizes splitting code into smaller, reusable pieces? 
JavaScript ES6 - Import, Export, and Modules 
In traditional JavaScript, we often had all our code in a single file, which quickly became hard to maintain. 

Exporting Modules: 
Named exports: You can export multiple things from a file. 
export const add = (a, b) => a + b; 
export const subtract = (a, b) => a - b; 

import React from 'react'; 
// Box components with different styles 
export const RedBox = ({ children }) => ( 
  <div style={{ 
    backgroundColor: 'red', 
    padding: '20px', 
    color: 'white', 
    margin: '10px' 
  }}> 
    {children} 
  </div> 
); 

export const BlueBox = ({ children }) => ( 
  <div style={{ 
    backgroundColor: 'blue', 
    padding: '20px', 
    color: 'white', 
    margin: '10px' 
  }}> 
    {children} 
  </div> 
); 

// Utility functions 
export const addBorder = (style) => ({ 
  ...style, 
  border: '2px solid black', 
  borderRadius: '5px' 
}); 

export const addShadow = (style) => ({ 
  ...style, 
  boxShadow: '0 4px 8px rgba(0,0,0,0.2)' 
}); 

// App component 
const App = () => { 
  const customStyle = addShadow (addBorder({ 
    backgroundColor: 'green', 
    padding: '20px', 
    color: 'white', 
    margin: '10px' 
  })); 

  return ( 
    <div> 
      <RedBox> 
        <h2>Red Box Content</h2> 
      </RedBox> 
      <BlueBox> 
        <h2>Blue Box Content</h2> 
      </BlueBox> 
      <div style={customStyle}> 
        <h2>Custom Box</h2> 
      </div> 
    </div> 
  ); 
}; 
export default App; 

Default exports: 
const multiply = (a, b) => a * b; 
export default multiply; 

Importing Modules: 
import multiply from './math.js'; 
import { add, subtract } from './math.js'; 


REACT PROPS - PASSING DATA INTO COMPONENTS 

What are Props? 
Props (short for "properties") are arguments passed into React components. 
Props let you customize components with data from a parent component. 

Passing Props Example: 
function Welcome(props) { 
  return <h1>Hello, {props.name}!</h1>; 
} 
<Welcome name="Alice" /> 

Destructuring Props: 
function Welcome({ name }) { 
  return <h1>Hello, {name}!</h1>; 
} 

Using propTypes: 
import PropTypes from 'prop-types'; 
function Welcome({ name }) { 
  return <h1>Hello, {name}!</h1>; 
} 
Welcome.propTypes = { 
  name: PropTypes.string.isRequired, 
}; 


MODULARIZE PROJECT: PASS PROPS TO CHILD COMPONENTS 

Project Structure 
src/ 
  - components/ 
    StudentList.jsx 
    StudentCard.jsx 
    SearchBar.jsx 
  - data/ 
    students.js 
  - App.jsx 
  - main.jsx 

Parent Component (App.jsx) 
import { useState } from "react"; 
import StudentList from "./components/StudentList"; 
import studentsData from "./data/students"; 
import SearchBar from "./components/SearchBar"; 

function App() { 
  const [students, setStudents] = useState(studentsData); 
  const [search, setSearch] = useState(""); 
  
  // Dynamic filtering 
  const filteredStudents = students.filter((student) => 
    student.name.toLowerCase().includes (search.toLowerCase()) 
  ); 

  return ( 
    <div style={{ padding: "20px" }}> 
      <h1>Student Management System</h1> 
      <SearchBar search={search} setSearch={setSearch} /> 
      <StudentList students={filteredStudents} /> 
    </div> 
  ); 
} 
export default App; 

Search Component (SearchBar.jsx) 
function SearchBar({ search, setSearch }) { 
  return ( 
    <input 
      type="text" 
      placeholder="Search student..." 
      value={search} 
      onChange={(e) => setSearch(e.target.value)} 
      style={{ padding: "8px", marginBottom: "10px", width: "100%" }} 
    /> 
  ); 
} 
export default SearchBar; 

List Component (StudentList.jsx) 
import StudentCard from "./StudentCard"; 

function StudentList({ students }) { 
  return ( 
    <div> 
      {students.length > 0 ? ( 
        students.map((student) => ( 
          <StudentCard key={student.id} student={student} /> 
        )) 
      ) : ( 
        <p>No students found</p> 
      )} 
    </div> 
  ); 
} 
export default StudentList; 

Child Component (StudentCard.jsx) 
function StudentCard({ student }) { 
  return ( 
    <div 
      style={{ 
        border: "1px solid #ccc", 
        padding: "10px", 
        marginBottom: "10px", 
        borderRadius: "8px", 
      }} 
    >
      <h3>{student.name}</h3> 
      <p>Course: {student.course}</p> 
      <p>Year Level: {student.year}</p> 
    </div> 
  ); 
} 
export default StudentCard; 


UI LAYER (FRONTEND) DYNAMIC RENDERING 

What should be dynamic? 
- Lists (students, products, users) 
- Forms (inputs controlled by state) 
- Conditional display (loading, empty state) 
- Components reused via props 

What should NOT be static? 
- Hardcoded student names 
- Fixed number of cards 
- Static dropdown values (if they come from DB) 

Process Layer (Logic / State Management) 
What should be dynamic? 
- Filtering (search) 
- Sorting 
- Form handling 
- State updates (add, edit, delete) 

Dynamic Search 
const filteredStudents = students.filter((s) => 
  s.name.toLowerCase().includes (search.toLowerCase()) 
); 

Data Layer (Database / API) 
What should be dynamic? 
Data should come from: 
- API (Node.js, Firebase, etc.) 
- Database (MySQL, MongoDB) 
- NOT hardcoded in React 

Wrong 
const students = [{ name: "Juan" }]; 

Correct 
useEffect(() => { 
  fetch("/api/students") 
  .then(res => res.json()) 
  .then(data => setStudents(data)); 
}, []); 

A good inventory system is NOT just CRUD. It should dynamically react to: 
- Data changes 
- User actions 
- System rules 

Updates automatically when: 
- New product added 
- Product edited/deleted 
- Stock changes 

products.map((item) => ( 
  <ProductCard key={item.id} item={item} /> 
)) 


COMPLETE DYNAMIC FLOW 
User Action (Add / Sell Product) -> Update State (React) -> Update Database (API) -> Recompute Logic (stock, alerts) -> UI Updates Automatically 

COMMON MISTAKES 
- Stock is manually edited (no logic) 
- No low-stock warning 
- No filtering/search 
- Data hardcoded 
- No computation (value, totals) 
- UI not updating automatically 

Minimum Dynamic Features 
- Product list using .map() 
- Search/filter 
- Add/Edit/Delete product 
- Stock updates dynamically 
- Low stock indicator 
- Dashboard summary 
- Sales transaction system 
- Auto stock deduction 
- Reports (daily/weekly) 
- API integration 
- Role-based UI (admin/user) 

SIMPLE RULE 
- If stock changes → UI must change 
- If user interacts → system must react immediately 
- If data updates → everything updates automatically
## Assets Imports
- Colors: `import { colors } from "@/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "@/assets/fonts/fonts";`
- Images: `import heroImage from "@/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "@/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.
