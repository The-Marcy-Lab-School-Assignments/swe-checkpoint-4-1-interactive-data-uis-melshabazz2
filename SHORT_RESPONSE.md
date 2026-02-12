# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

- Asynchronous code allows a program to start a task, like an API request with `fetch()`, without pausing the rest of the program. Instead of blocking the call stack, fetch() returns a Promise, and the result is handled later using `.then()` or `async/await`.

- This is important in JavaScript because it runs on a single-threaded event loop. If tasks like network requests were synchronous, the UI would freeze while waiting for a response. Asynchronous code makes applications more responsive and allows multiple operations to happen without blocking the main thread.


## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
- Asynchronous code allows a program to start a task, like an API request with fetch(), without pausing the rest of the program. Instead of blocking the call stack, fetch() returns a Promise, and the result is handled later using .then() or async/await.


## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

- Vite is a modern frontend build tool and development server. During development, it uses native ES modules to serve files on demand instead of bundling everything first, which makes startup time much faster.

- It solves the slow build and reload times that older tools like Webpack can have, especially in larger projects. For production, Vite uses Rollup to create optimized bundles. Alternatives include Webpack and Parcel, but Vite is popular because it improves the developer experience and performance.

