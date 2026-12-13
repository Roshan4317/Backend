## File System Access in Browser vs. Node.js
JavaScript running inside a browser cannot freely access, read, modify, or delete files on our local file system due to security and privacy restrictions. However, it can access certain files with explicit user permission.

On the other hand, Node.js provides access to the operating system through built-in modules such as the fs (File System) module. It allows us to create, read, update, and delete files and directories, subject to operating system permissions.

## Global Object in Browser vs. Node.js
A global object is an object that provides access to globally available properties, functions, and APIs within a JavaScript runtime environment.
- In the browser, the global object is known as window.
- In Node.js, the global object is known as global.

## - JavaScript provides a common, standardized way to access the global object in different environments using globalThis.

## In the Browser
console.log(globalThis === window); // true

## In Node.js
console.log(globalThis === global); // true