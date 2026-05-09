# React Foundations
### Compiled Reference — Weeks 2–6

---

## Table of Contents

1. [JSX & Embedding JavaScript Expressions](#1-jsx--embedding-javascript-expressions)
2. [JSX Attributes & Styling](#2-jsx-attributes--styling)
3. [Passing Props](#3-passing-props)
4. [Styling React Elements](#4-styling-react-elements)
5. [React Developer Tools](#5-react-developer-tools)
6. [Mapping Data to Components](#6-mapping-data-to-components)

---

## 1. JSX & Embedding JavaScript Expressions

JSX lets you embed JavaScript directly inside UI markup using `{}` curly braces. Anything inside `{}` is treated as a normal JavaScript expression.

```jsx
const name = "John";
const greeting = <h1>Hello, {name}!</h1>;
```

> You can embed variables, function calls, or expressions like `{2 + 2}`.

---

### Interpolating Variables

Interpolation means inserting a variable's value into JSX. You can insert:

- Strings
- Numbers
- Function results
- Any JavaScript expression

```jsx
const age = 25;
const element = <p>I am {age} years old.</p>;
```

---

### Interpolating Functions

```jsx
function getGreeting(user) {
  return "Hello, " + user + "!";
}

const user = "Jane";
const element = <h1>{getGreeting(user)}</h1>;
```

---

## 2. JSX Attributes & Styling

JSX attributes look similar to HTML but follow **camelCase** naming — this keeps them consistent with JavaScript conventions.

| HTML Attribute | JSX Equivalent |
|----------------|---------------|
| `class`        | `className`   |
| `for`          | `htmlFor`     |
| `onclick`      | `onClick`     |
| Boolean attrs  | `{true}` or omitted |

### HTML vs JSX Comparison

```html
<!-- HTML -->
<button onclick="handleClick()">Click Me</button>
<img src="image.jpg" alt="An image" />
```

```jsx
{/* JSX */}
<button onClick={handleClick}>Click Me</button>
<img src="image.jpg" alt="An image" />
```

### Special Attribute Examples

```jsx
const element = <div className="container">Hello</div>;
const label = <label htmlFor="nameInput">Name</label>;
```

---

## 3. Passing Props

**Props** (short for "properties") are how data is passed from a **parent** component to a **child** component — just like HTML attributes, but dynamic.

### Passing a String Prop

```jsx
// Parent
function Parent() {
  return <Child name="John" />;
}

// Child
function Child(props) {
  return <h1>Hello, {props.name}!</h1>;
}
```

### Passing a JavaScript Expression as a Prop

```jsx
// Parent
function Parent() {
  const age = 25;
  return <Child name="Alice" age={age} />;
}

// Child
function Child(props) {
  return <p>{props.name} is {props.age} years old.</p>;
}
```

> The key difference from HTML: prop values wrapped in `{}` are dynamic JavaScript expressions, not plain strings.

---

## 4. Styling React Elements

### Inline Styling

React's `style` attribute expects a **JavaScript object**, not a CSS string like in HTML. Property names use camelCase.

```jsx
const element = (
  <h1 style={{ color: 'blue', backgroundColor: 'lightgray' }}>
    Styled Text
  </h1>
);
```

Full component example:

```jsx
import React from 'react';

function App() {
  const element = (
    <h1 style={{ color: 'blue', backgroundColor: 'lightgray' }}>
      Styled Text
    </h1>
  );
  return (
    <div>
      {element}
      <h1>Hello, React!</h1>
      <p>Welcome to my first React app.</p>
    </div>
  );
}

export default App;
```

---

### External CSS

Import a `.css` file and apply class names using the `className` attribute.

**App.css**
```css
.styled-heading {
  color: blue;
  background-color: lightgray;
  padding: 10px;
  border-radius: 5px;
  text-align: center;
}
```

**App.js**
```jsx
import React from 'react';
import './App.css';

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
```

---

## 5. React Developer Tools

React Dev Tools is a browser extension that lets you inspect your app's component tree, track props/state, and debug hooks in real time.

### Why Use It?

- Visually trace how components are nested
- Inspect the props and state of any component
- Identify unnecessary re-renders that hurt performance

---

### Feature: Component Hierarchy View

Shows the full tree structure of your app — useful for tracing how child components render inside parents.

**Example tree for a blog app:**

```
App
└── BlogList
    └── BlogPost (×n)
```

**App.js**
```jsx
import React from 'react';
import BlogList from './BlogList';

const App = () => {
  const blogs = [
    { id: 1, title: 'First Blog Post',  author: 'John Doe',   content: 'Content of first blog post...'  },
    { id: 2, title: 'Second Blog Post', author: 'Jane Smith', content: 'Content of second blog post...' },
    { id: 3, title: 'Third Blog Post',  author: 'Bob Johnson', content: 'Content of third blog post...' },
  ];

  return (
    <div className="app">
      <h1>My Blog</h1>
      <BlogList blogs={blogs} />
    </div>
  );
};

export default App;
```

**BlogList.js**
```jsx
import React from 'react';
import BlogPost from './BlogPost';

const BlogList = ({ blogs }) => {
  return (
    <div className="blog-list">
      {blogs && blogs.length > 0 ? (
        blogs.map(blog => (
          <div className="blog-preview" key={blog.id}>
            <BlogPost
              title={blog.title}
              author={blog.author}
              content={blog.content}
            />
          </div>
        ))
      ) : (
        <p>No blogs to display</p>
      )}
    </div>
  );
};

export default BlogList;
```

**BlogPost.js**
```jsx
import React from 'react';

const BlogPost = ({ title, author, content }) => {
  return (
    <div className="blog-post">
      <h2 className="blog-title">{title}</h2>
      <p className="blog-author">Written by: {author}</p>
      <div className="blog-content">
        <p>{content}</p>
      </div>
      <div className="blog-actions">
        <button className="like-button">Like</button>
        <button className="comment-button">Comment</button>
      </div>
    </div>
  );
};

export default BlogPost;
```

---

### Feature: Props & State Inspection

Click any component in Dev Tools to see:

| Concept | Description | Source |
|---------|-------------|--------|
| **Props** | Values passed in from a parent component | External |
| **State** | Data the component manages internally | Internal |

**How to inspect:**
1. Open your React app in the browser
2. Open browser DevTools → **Components** tab
3. Click any component in the tree to view its props and state

**Example — TodoItem & TodoList:**

```jsx
// TodoItem.js
import React from 'react';

const TodoItem = ({ task, isComplete }) => {
  return (
    <div style={{ textDecoration: isComplete ? 'line-through' : 'none' }}>
      {task}
    </div>
  );
};

export default TodoItem;
```

```jsx
// TodoList.js
import React, { useState } from 'react';
import TodoItem from './TodoItem';

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, task: 'Learn React',             isComplete: false },
    { id: 2, task: 'Practice with Dev Tools', isComplete: true  },
  ]);

  return (
    <div>
      {todos.map(todo => (
        <TodoItem key={todo.id} task={todo.task} isComplete={todo.isComplete} />
      ))}
    </div>
  );
};

export default TodoList;
```

> Dev Tools will show `isComplete: false` on `<TodoItem>` if a task isn't completing — making bugs easy to spot.

---

### Feature: Component Re-render Tracking

Helps you identify components that re-render unnecessarily, which affects performance.

**Why it matters:**
- Avoid re-renders on components that don't need to update
- Debug unexpected re-renders caused by state/prop changes
- Optimize with `React.memo`, `useMemo`, `useCallback`

---

### Feature: Hooks Debugging

#### `useState`

```jsx
const [count, setCount] = useState(0);

useEffect(() => {
  console.log(count); // Logs the state value on every change
}, [count]);
```

**Debugging tips:**
- Use `console.log()` to print state when it changes
- Use React DevTools to inspect live state values
- Track re-renders triggered by state updates

---

#### `useEffect`

```jsx
useEffect(() => {
  console.log('Component mounted or count changed');
  return () => {
    console.log('Cleanup or before re-run');
  };
}, [count]);
```

**Debugging tips:**
- Log before/after the effect runs
- Verify the dependency array is correct — wrong dependencies cause effects to fire at the wrong time
- Use the **Profiler** tab in DevTools to inspect when effects trigger

---

#### `useContext`

```jsx
const contextValue = useContext(MyContext);

useEffect(() => {
  console.log(contextValue); // Logs context value whenever it changes
}, [contextValue]);
```

**Debugging tips:**
- Log the context value to confirm what's being passed
- Verify the Provider is set up correctly and wrapping the right components

---

#### `useMatch` *(formerly `useRoute`)*

> Note: `useRoute` is not a standard hook. Use `useMatch` from React Router instead.

```jsx
const match = useMatch('/products/:id');

useEffect(() => {
  console.log(match); // Logs match info or null
}, [match]);
```

---

#### `useLocation`

```jsx
const location = useLocation();

useEffect(() => {
  console.log(location); // Logs pathname, search, hash, state
}, [location]);
```

**Debugging tips:**
- Use to track URL changes or query parameters
- Check `location.state` to verify data passed during navigation

---

#### `useNavigate` *(replaces `useHistory` in React Router v6)*

> Note: `useHistory` was removed in React Router v6. Use `useNavigate` instead.

**Debugging tips:**
- Log before/after `navigate()` calls to confirm navigation triggers correctly
- Verify paths and state arguments are correct
- Use DevTools to confirm component re-renders after route changes

---

## 6. Mapping Data to Components

React's `.map()` method is the standard way to **render lists dynamically** — turning an array of data into an array of components.

### Why Use `.map()`?

- **Scalable** — UI updates automatically as data changes
- **Readable** — separates data from presentation
- **Efficient** — each item gets its own isolated component

---

### Basic Example

```jsx
const products = [
  { id: 1, name: 'Aspirin' },
  { id: 2, name: 'Paracetamol' },
];

const ProductList = () => {
  return (
    <div>
      {products.map((product) => (
        <Product key={product.id} name={product.name} />
      ))}
    </div>
  );
};
```

### With Multiple Props

```jsx
const products = [
  { id: 1, name: 'Paracetamol', price: 50  },
  { id: 2, name: 'Ibuprofen',   price: 80  },
  { id: 3, name: 'Vitamin C',   price: 100 },
];

function ProductList() {
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name} — ₱{product.price}
        </li>
      ))}
    </ul>
  );
}
```

> Always provide a unique `key` prop when rendering lists — React uses it to track which items changed.

---

### `.map()` Syntax Reference

```js
const newArray = array.map((element, index, array) => {
  // return transformed element
});
```

**Example:**
```js
const numbers = [1, 2, 3, 4];
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8]
```

- Transforms each element and returns a **new array**
- Does **not** mutate the original array
- Always returns an array with the **same length**

---

### `.filter()` Method

`.filter()` returns a new array containing only the elements that pass a given condition.

```js
const newArray = array.filter((element, index, array) => {
  // return true to keep the element
});
```

**Example:**
```js
const numbers = [1, 2, 3, 4];
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // [2, 4]
```

- Does **not** mutate the original array
- Returns a new array that may be **shorter** than the original
- Often combined with `.map()` — filter first, then render

---

*End of React Foundations Reference*
