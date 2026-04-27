REACT DEV TOOLS & MAPPING DATA TO COMPONENTS


React Dev Tools

React Dev Tools is a powerful browser extension that allows developers to inspect the React component tree of their applications.

It is known for its component-based architecture, which allows developers to build complex user interfaces by composing small, reusable components. As we dive deeper into building scalable applications, two essential concepts come into play: React Developer Tools (React Dev Tools) and mapping data to components.


React Dev Tools: A Developer's Companion

React Dev Tools is a powerful browser extension that allows developers to inspect the React component hierarchy, view props and state, and understand how components interact in real-time.

Why is it useful?
- It helps in debugging complex component trees by visually showing how components are nested.
- You can inspect props and state of each component, making it easier to track data flow.
- It simplifies the troubleshooting of rendering issues, performance bottlenecks, and prop mismanagement.


Features of React Dev Tools

- Component Hierarchy View
- Props and State Inspection
- Component Re-render Tracking
- Hooks Debugging (useState, useEffect, useContext, etc.)


COMPONENT HIERARCHY VIEW

- Shows the full tree structure of your app's components.
- Useful for tracing how a child component is rendered inside a parent.

Example:
In a blog app, you can see how <BlogList> contains multiple <BlogPost> components.

When you're developing in React, your application is made up of a tree of components-each one nested inside another. React Dev Tools gives you a visual map of this hierarchy, helping you trace how data flows and how UI elements are structured.


Blog App Component Tree

Let's say we have a blog app with this component structure:
- App
  - BlogList
    - BlogPost (repeated)

App.js
import React from 'react';
import BlogList from './BlogList';

const App = () => {
  // Sample blog data that should be passed to BlogList
  const blogs = [
    { id: 1, title: 'First Blog Post', author: 'John Doe', content: 'Content of first blog post...' },
    { id: 2, title: 'Second Blog Post', author: 'Jane Smith', content: 'Content of second blog post...' },
    { id: 3, title: 'Third Blog Post', author: 'Bob Johnson', content: 'Content of third blog post...' }
  ];

  return (
    <div className="app">
      <h1>My Blog</h1>
      <BlogList blogs={blogs} />
    </div>
  );
};
export default App;


BlogList.js (Version 1)
import React from 'react';

const BlogList = ({ blogs }) => {
  return (
    <div className="blog-list">
      {blogs && blogs.length > 0 ? (
        blogs.map(blog => (
          <div className="blog-preview" key={blog.id}>
            <h2>{blog.title}</h2>
            <p>Written by: {blog.author}</p>
            <p>{blog.content}</p>
          </div>
        ))
      ) : (
        <p>No blogs to display</p>
      )}
    </div>
  );
};
export default BlogList;


BlogList.js (Version 2 - using BlogPost Component)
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


BlogPost.js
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


PROPS AND STATE INSPECTION

When you click a component in the Dev Tools, you can see:
- Props: Data passed from the parent.
- State: The component's local reactive data.

Example:
If a <TodoItem> component doesn't mark as completed, Dev Tools might show that isComplete: false is being passed.

What are Props and State?
1. Props
Description: Short for "properties," these are values passed from a parent component to a child.
Source: External

2. State
Description: Data maintained within a component that can change over time.
Source: Internal


How to Inspect in Dev Tools
- Open your React app in the browser.
- Open React Developer Tools from your browser's dev tools.
- Click on a component from the Component Tree.


Example Todo App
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

// TodoList.js
import React, { useState } from 'react';
import TodoItem from './TodoItem';

const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, task: 'Learn React', isComplete: false },
    { id: 2, task: 'Practice with Dev Tools', isComplete: true },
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


COMPONENT RE-RENDER TRACKING

Helps you identify unnecessary renders which affect performance.

Example: A header re-renders every time the app updates a todo-Dev Tools can help trace that.

Why Track Re-renders?
- To improve performance by avoiding re-renders of components that didn't actually need to update.
- To debug cases where components re-render unexpectedly due to state or prop changes.
- To optimize logic using React.memo, useMemo, useCallback, etc.


HOOKS DEBUGGING

You can see state values and changes from React Hooks directly (useState, useEffect, useContext).


useState
The useState hook is used to manage component state. To debug useState, you can:
- Log the state value: Use console.log() to print the current state value whenever it changes.
- Use React Developer Tools: The React DevTools browser extension allows you to inspect the component's state and props at any given time.
- Check the render flow: React will rerender the component whenever the state updates, so tracking rerenders can help debug state changes.

const [count, setCount] = useState(0);
useEffect(() => {
  console.log(count); // Logs state value whenever it changes
}, [count]);


useEffect
The useEffect hook is used to run side effects in your component. To debug useEffect, you can:
- Log before and after execution: Use console.log() to print out any values before or after the effect runs.
- Check dependency array: Make sure the dependencies are correct, otherwise, the effect might run at the wrong time.
- React Developer Tools: Use the "Profiler" tab in React DevTools to inspect when effects are triggered.

useEffect (() => {
  console.log('Component mounted or count changed');
  return () => {
    console.log('Cleanup or before re-run');
  };
}, [count]);


useContext
The useContext hook is used to access values from a React context. To debug useContext, you can:
- Log the context value: Just like useState, you can use console.log() to print out the current value of the context.
- Inspect the provider value: Ensure the context provider is set up correctly and is providing the correct value to its consumers.
- React DevTools: Inspect the context values through React DevTools to see what's being passed down to the components.

const contextValue = useContext(MyContext);
useEffect(() => {
  console.log(contextValue); // Logs the context value whenever it changes
}, [contextValue]);


useRoute / useMatch
useRoute is not a standard React Router hook. You might be thinking of useMatch or a custom hook. But assuming it refers to matching the current route:
The useRoute (or more appropriately useMatch) hook is used to match the current location against a specific route pattern. It returns match information if the URL matches. To debug useRoute:
- Log the match result: Use console.log() to check if the current URL matches the desired pattern.
- Check route patterns: Make sure the pattern you pass to useMatch matches the format of the current route.
- Use DevTools: Inspect the current URL in the browser to confirm the route being accessed.

const match = useMatch('/products/:id');
useEffect(() => {
  console.log(match); // Logs route match info or null
}, [match]);


useHistory / useNavigate
In React Router v6, useHistory has been replaced by useNavigate. The useHistory hook (in React Router v5) is used to access the history instance for navigation programmatically. To debug useHistory:
- Log the history object: Check its methods like push, replace, etc. Track navigation calls: Log when history.push() or history.replace() are called to ensure proper navigation.
- Ensure Router is wrapping your component: History won't be available if the component isn't inside a <Router>.

const history = useHistory();
useEffect(() => {
  console.log(history); // Logs the history object
}, []);


useLocation
The useLocation hook gives you access to the current location object (pathname, search, hash, state) in React Router. To debug useLocation:
- Log the location: Useful for tracking URL changes or query params.
- Track pathname/state changes: Use useEffect to react to changes in the current route.
- Check navigation state: Use it to verify if data was passed during navigation.

const location = useLocation();
useEffect(() => {
  console.log(location); // Logs the location object
}, [location]);


useNavigate
The useNavigate hook (React Router v6+) is used to programmatically navigate between routes. To debug useNavigate:
- Log before/after navigation: Useful for ensuring navigation is triggered.
- Check navigation arguments: Ensure paths and optional states are correctly passed.
- React DevTools: Use to confirm component re-renders after route changes.


MAPPING DATA TO COMPONENTS: RENDERING LISTS DYNAMICALLY

React's .map() method is a common and powerful way to render components dynamically based on data. When you pass an array of data (such as a list of products, messages, or users), .map() allows you to create a new React component for each item in that list.

Why is this important?
- It supports scalability, since your UI can dynamically adapt as the data changes.
- It's efficient and readable, making it easier to manage large data sets.
- It enables you to separate concerns, as each item is handled by its own component.

Example 1:
const products = [
  { id: 1, name: 'Aspirin' },
  { id: 2, name: 'Paracetamol' }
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

Example 2:
const products = [
  { id: 1, name: 'Paracetamol', price: 50 },
  { id: 2, name: 'Ibuprofen', price: 80 },
  { id: 3, name: 'Vitamin C', price: 100 }
];

function ProductList() {
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name} - {product.price}
        </li>
      ))}
    </ul>
  );
}


The .map() Method
The .map() method transforms each element in an array and returns a new array with the same number of elements.
It does not change the original array. It applies a function to each element, and the result of that function is added to the new array. Always returns a new array with the same length as the original.

const newArray = array.map((element, index, array) => {
  // return transformed element
});

Example:
const numbers = [1, 2, 3, 4];
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8]


The .filter() Method
The .filter() method is used to filter elements based on a condition and returns a new array of only the elements that pass the test.
It does not change the original array. It runs a function on each element, and only keeps the elements for which the function returns true. Returns a new array that may be shorter than the original.

const newArray = array.filter((element, index, array) => {
  // return true to keep the element
});

Example:
const numbers = [1, 2, 3, 4];
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // [2, 4]

END
## Assets Imports
- Colors: `import { colors } from "@/assets/colors/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "@/assets/fonts/fonts";`
- Images: `import heroImage from "@/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "@/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.
