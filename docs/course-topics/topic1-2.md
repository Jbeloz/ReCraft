REACT

React (also called React.js or ReactJS) is an open-source JavaScript library used for building user interfaces (UIs), particularly for single-page applications (SPAs) where you need a dynamic and responsive front end.

localhost:3000
Edit src/App.js and save to reload.
Learn React

Component-Based Architecture
React allows you to build encapsulated components that manage their own state. These components can then be combined to create complex UIs. Think of components as reusable building blocks (e.g., buttons, forms, cards).

Declarative Syntax
React uses a declarative approach, meaning you describe what you want the UI to look like for a given state, and React takes care of updating the UI when the data changes.

Virtual DOM
React creates a lightweight copy of the actual DOM (called the Virtual DOM). When the state of a component changes, React compares the new Virtual DOM with the previous one and updates only the parts that changed, making it fast and efficient. 

JSX (JavaScript XML) 
React uses JSX, which is a syntax extension that allows you to write HTML-like code inside JavaScript.

React is a JavaScript library for building user interfaces. It helps you create:
- Components (UI pieces)
- State management
- DOM updates using a virtual DOM
- Hooks (e.g., useState, useEffect)
React is what you use to build the actual UI and user experience.


SETTING UP REACT (CREATE REACT APP)

Step 1: Install Node.js and npm
Make sure you have Node.js and npm (Node Package Manager) installed on your machine.
node -v
npm -v

Step 2: Create a React Project
Use the create-react-app command to set up a new React project.
npx create-react-app my-react-app

Step 3: Navigate to Your Project
Once the project is created, navigate into the project directory:
cd my-react-app

Step 4: Start the Development Server
Run the following command to start the development server:
npm start
This will open your React app in the browser at http://localhost:3000.


SETTING UP REACT (VITE)

Step 1: Install Node.js
Make sure you have Node.js installed (which includes npm). Download and install Node.js: https://nodejs.org/

Step 2: Create Vite Project
Run this command to create a Vite project with React + TypeScript template:
npm create vite@latest

Command Line Process:
C:\Users\Vergil>npm create vite@latest
> npx
> create-vite
Project name: my-vite-app (or my-vite-project)
Select a framework: React
Select a variant: TypeScript

Scaffolding project in C:\Users\Vergil\my-vite-project...
Done. Now run:
cd my-vite-project
npm install
npm run dev

Vite
A tooling system (like Webpack or Parcel) that helps:
- Serve your React project fast in development (hot reload, etc.)
- Bundle your project for production.
It does NOT build UIs; it just helps "run" or "build" your app.

React
A UI library that helps you:
- Build components (e.g., buttons, forms, layouts).
- Manage state and handle events.
- React to changes in data dynamically (hence the name "React").

TypeScript
A language that is basically JavaScript + Types.
- Example: you can specify variable types (string, number, etc.)
- Catches bugs early during development.
- Works with React to make your code safer and more predictable.

Install dependencies
Navigate to the project folder:
cd my-vite-app
npm install

Step 5: Run the development server
npm run dev
VITE v4.x.x ready in xxx ms
-> Local: http://localhost:5173/


FOLDER STRUCTURE

In folder file:
src/: Contains your React components and application code.
public/: Contains static assets like index.html.
package.json: Lists your project dependencies and scripts.

Solution Explorer - Folder View
my-react-app 
- public
  - favicon.ico
  - index.html
  - logo192.png
  - logo512.png
  - manifest.json
  - robots.txt
- src
  - App.css
  - App.js
  - App.test.js
  - index.css
  - index.js
  - logo.svg
  - reportWebVitals.js
  - setupTests.js
- .gitignore
- package-lock.json
- package.json
- README.md


REACT CODE ANATOMY

import React from 'react';
- This imports the React library from the installed react package.
- React must be in scope when you use JSX (even though in newer React versions it might not be strictly required for simple JSX).
- It provides core functionality, including the ability to create React elements.

function App() {
- This defines a React functional component named App.
- In React, components are functions that return JSX and describe what should appear on the UI.

return (
- This is the return statement inside the component.
- It returns JSX, which React will render to the DOM (browser).
- JSX looks like HTML but is actually syntactic sugar for React.createElement().

Syntactic Sugar Definition:
In computer science, syntactic sugar is syntax within a programming language that is designed to make things easier to read or to express. It makes the language "sweeter" for human use: things can be expressed more clearly, more concisely, or in an alternative style that some may prefer.

<div>
- A JSX div element is returned. Like in HTML, div is a container element.

<h1>Hello, React!</h1>
- This is an <h1> heading element in JSX. It will display "Hello, React!" on the webpage as a big header.

<p>Welcome to my first React app.</p>
- A paragraph (<p>) element with text inside. It will show "Welcome to my first React app." below the header.

</div>
- This closes the JSX <div> and completes the return() block. It finishes the structure of the component.

export default App;
- This exports the App component as the default export of the file.
- This allows it to be imported and used elsewhere (e.g., in index.js when ReactDOM renders <App />).


Full App Component Example:
import React from 'react';

function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>Welcome to my first React app.</p>
    </div>
  );
}
export default App;

- JSX written directly inside return block.
- <h1> and <p> are direct children of <div>.
- Displays both <h1> and <p> elements.


JSX Variables
const element = <h1>Hello, JSX!</h1>;
- This creates a JSX element and assigns it to a constant variable called element.
- The line <h1>Hello, JSX!</h1> is JSX, but behind the scenes React compiles it into React.createElement('h1', null, 'Hello, JSX!').

return (
  <div>
    {element}
  </div>
);
- Inside the returned JSX: A <div> container is created.
- Inside the <div>, {element} is used.
- Curly braces {} in JSX are used to embed a JavaScript expression inside JSX. Here, it is embedding the element constant (which is <h1>Hello, JSX!</h1>).

Using the Variable in App:
function App() {
  const element = <h1>Hello, JSX!</h1>;
  return (
    <div>
      {element}
    </div>
  );
}
export default App;

- JSX is stored in a variable first, then injected using {}.
- Only element is rendered inside <div>.
- Displays just one <h1> from the element variable.


WHAT IS JSX?

JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows you to write HTML-like code in React. JSX makes it easier to create and visualize React elements.
JSX is not a string or HTML; it gets compiled into JavaScript.

JSX vs. HTML Differences:
- JSX uses className instead of class.
- JSX uses htmlFor instead of for.
- JSX requires self-closing tags (e.g., <img />).


JAVASCRIPT EXPRESSIONS IN JSX

Embedding JavaScript Expressions in JSX:
- You can insert or "embed" JavaScript expressions inside {} curly braces within JSX elements.
- This allows you to mix dynamic data into your UI.

const name = "John";
const greeting = <h1>Hello, {name}!</h1>;

Anything inside {} is treated as normal JavaScript. You can embed variables, function calls, or expressions like {2 + 2}.

Interpolating Variables and Functions:
Interpolation means inserting values (variables) into JSX. You can insert Strings, Numbers, Functions, Results, and Expressions.

Interpolating Numbers:
const age = 25;
const element = <p>I am {age} years old.</p>;

Interpolating Functions in JSX:
function getGreeting(user) {
  return "Hello, " + user + "!";
}
const user = "Jane";
const element = <h1>{getGreeting(user)}</h1>;


JSX ATTRIBUTES AND STYLING REACT ELEMENTS

JSX Attributes look very similar to HTML attributes but with a few differences.
- JSX uses camelCase for attribute names instead of lowercase (like in HTML).
- Attribute values are written inside quotes "" for strings or curly braces {} for JavaScript expressions.

Why camelCase?
The reason for using camelCase in JSX is to maintain consistency with JavaScript conventions. In JavaScript, variable and function names often follow camelCase, where the first word is lowercase, and subsequent words are capitalized (e.g., backgroundColor, onClick). JSX attributes align with this naming style to make the code more consistent and easier to work with.

Examples:
- HTML: <button onclick="handleClick()">Click Me</button>
- HTML: <img src="image.jpg" alt="An image" />
- JSX: <button onClick={handleClick}>Click Me</button>
- JSX: <img src="image.jpg" alt="An image" />

const element = <img src="logo.png" alt="Logo Image" />;
const link = <a href="https://example.com">Visit Example</a>;

HTML vs JSX Table:
- HTML: class | JSX: className
- HTML: for | JSX: htmlFor
- HTML: Boolean attrs | JSX: {true} or omitted

Example of special attributes:
const element = <div className="container">Hello</div>;
const label = <label htmlFor="nameInput">Name</label>;


PASSING PROPS USING JSX ATTRIBUTES

In React, props (short for "properties") are used to pass data from a parent component to a child component. When using JSX to define components, props are passed using attributes, much like how HTML attributes work.

In JSX, you can pass props to a child component just like you would pass values to HTML attributes. The key difference is that the value of a JSX attribute can be dynamic (JavaScript expressions can be used).

Example:
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
const element = <Welcome name="John" />;

Basic Example: Passing a String Prop
In JSX, you can pass props to a child component using attributes inside the parent component.

function Parent() {
  return <Child name="John" />;
}

Child Component:
function Child(props) {
  return <h1>Hello, {props.name}!</h1>;
}
- In the Parent component, we are passing a prop called name with the value "John" to the Child component.
- In the Child component, we access this prop via props.name and display it.

Passing a JavaScript Expression as a Prop:
JSX allows you to pass more than just strings; you can also pass JavaScript expressions inside curly braces {}.

function Parent() {
  const age = 25;
  return <Child name="Alice" age={age} />;
}

Child Component:
function Child(props) {
  return <p>{props.name} is {props.age} years old.</p>;
}


ACTIVITY / WEEK 3

Inline Styling
React allows you to add styles directly to elements using the style attribute, but it expects a JavaScript object instead of a string like in HTML.

Styling React Elements:
const element = <h1 style={{ color: 'blue', backgroundColor: 'lightgray' }}>Styled Text</h1>;

import React from 'react';
function App() {
  const element = <h1 style={{ color: 'blue', backgroundColor: 'lightgray' }}>Styled Text</h1>;
  return (
    <div>
      {element} {/* Now the element will be rendered here */}
      <h1>Hello, React!</h1>
      <p>Welcome to my first React app.</p>
    </div>
  );
}
export default App;

External CSS
Import a CSS file and use className.

/* App.css */
.styled-heading {
  color: blue;
  background-color: lightgray;
  padding: 10px;
  border-radius: 5px;
  text-align: center;
}

import './App.css';

Use className instead of inline styles:
import React from 'react';
import './App.css'; // Importing external CSS

function App() {
  return (
    <div>
      <h1 className="styled-heading">Styled Text</h1>
      <h1>Hello, React!</h1>
      <p>Welcome to my first React app.</p>
    </div>
  );
}
export default App;


QUIZ
(No specific quiz questions provided in the document, just the heading "Quiz").


ASSIGNMENT
1. Create a React component that displays a list of items (e.g., fruits) using JSX and JavaScript expressions.
2. Style the list using both inline styles and external CSS.
## Assets Imports
- Colors: `import { colors } from "@/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "@/assets/fonts/fonts";`
- Images: `import heroImage from "@/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "@/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.
