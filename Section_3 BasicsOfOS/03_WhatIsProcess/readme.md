## What is a Process?
A process is an instance of a program that is currently being executed by the operating system.

Whenever we open an application such as VS Code, Excel, or Google Chrome, the operating system creates one or more processes for that application.

Every process has its own memory space and may require CPU time and other system resources to perform its tasks.

## A process is a unit of execution managed by the operating system.
System Resources
- Memory (RAM) – Temporarily stores the data and instructions required by a process.
- Disk (HDD/SSD) – Stores programs and files permanently until they are deleted.
- CPU (Processor) – Executes the instructions of a process.
- Operating System – Manages processes and allocates system resources to them.

## Note: A single program can create multiple processes. For example, Google Chrome can create separate processes for different tabs and extensions.

## Different States of a Process
A process goes through different states during its lifecycle.

## 1. New State
The process is being created by the operating system.

Example: You double-click on VS Code to open it.

## 2. Ready State
The process is ready to execute but is waiting for the CPU to become available.

## 3. Running State
The CPU is currently executing the instructions of the process.

## 4. Waiting State (Blocked State)
The process is waiting for an event or operation to complete before it can continue execution.

Examples:
- Waiting for a file to be read.
- Waiting for a network response.
- Waiting for user input.

## 5. Sleeping State
The process temporarily pauses its execution, often for a specified period or until an event occurs.

Example: A process sleeps for 5 seconds before continuing its execution.

Sleeping is commonly considered a type of waiting state.

## 6. Terminated State
The process has completed its execution or has been stopped, and the operating system reclaims its resources.

Example: You close an application and its process exits.