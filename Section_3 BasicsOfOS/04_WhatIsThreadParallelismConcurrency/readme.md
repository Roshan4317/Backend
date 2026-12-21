# Threads, Concurrency and Parallelism

## 1. What is a Thread?

A thread is the smallest unit of execution within a process that can be scheduled by the operating system.

In simple words, **a thread is a worker of a process.**

- A process is an instance of a running program.
- Every running process has at least one thread, called the main thread.
- A process can create multiple threads to perform different tasks.
- Threads belonging to the same process share memory and resources.
- Creating a thread is generally faster and easier than creating a process.

## 2. Why Do We Need Threads?

Suppose our computer has 12 CPU cores, and we are using Google Chrome to perform multiple tasks, such as:

- Watching a YouTube video.
- Downloading a file.
- Scrolling through a website.
- Opening multiple tabs.

Suppose Chrome is running as a single process with only one thread.

Since a single thread can execute on only one logical processor at a time, it cannot utilize all 12 cores simultaneously. If no other processes are running, the remaining cores may stay idle.

Performing multiple computational tasks using a single thread may make our application slow and unresponsive.

To solve this problem, a process can create multiple threads and distribute different tasks among them.

For example:

- Thread 1 → Playing a video → Core 1
- Thread 2 → Downloading a file → Core 2
- Thread 3 → Rendering a webpage → Core 3
- Thread 4 → Handling user interactions → Core 4

These threads can execute simultaneously on different cores, making our application smoother and more responsive.

> **Note:** In reality, Google Chrome uses multiple processes as well as multiple threads.

### Important Points

- A single thread can execute on only one logical processor at a time.
- A single process can contain multiple threads.
- Multiple threads of the same process can execute on different cores simultaneously.
- The operating system decides which thread will execute on which logical processor and for how long.

## 3. Why Don't We Create Multiple Processes Instead of Threads?

Creating a new process generally takes more time and requires more system resources because each process has its own separate memory space.

However, when we create a thread, it shares the existing memory and resources of its parent process.

Therefore, creating a thread is generally faster and less resource-intensive than creating a process.

Each thread still requires some additional memory for its own stack, registers and execution state.

### Process

- A process is heavyweight.
- It generally takes more time to create.
- It has its own separate memory space.
- It requires more system resources.
- Communication between processes is relatively complex.
- Context switching is generally more expensive.
- It provides better isolation between running programs.

### Thread

- A thread is lightweight.
- It generally takes less time to create.
- It shares memory and resources with other threads of the same process.
- It requires fewer system resources.
- Communication between threads is relatively easier.
- Context switching is generally less expensive.
- An error in one thread can affect the entire process.

## 4. How Do Threads Work?

When a process starts, it has a main thread that executes instructions.

A process can create additional threads and distribute different tasks among them.

These threads can execute on separate CPU cores simultaneously or share the same core through context switching.

For example, suppose a process has three tasks:

- Task A → Downloading a video.
- Task B → Playing a video.
- Task C → Handling user interactions.

We can divide these tasks among three threads:

- Thread 1 → Task A
- Thread 2 → Task B
- Thread 3 → Task C

The operating system schedules these threads on the available logical processors.

If our application uses a single thread and performs tasks synchronously, it may need to finish one task before starting another.

However, a single-threaded application can also handle multiple tasks concurrently using asynchronous operations.

## 5. Is It Beneficial to Create Multiple Threads If We Have Only One Core?

Yes, it is beneficial even if we have only one CPU core with one logical processor.

Suppose we want to download and watch a video at the same time.

### Without Concurrency

If we perform both tasks synchronously, the following happens:

- First, the entire video is downloaded.
- After the download is completed, the video starts playing.
- The user has to wait until the entire video is downloaded.

This results in a poor user experience.

### With Multithreading

We can create two threads to perform these tasks.

- Thread 1 → Downloading the video.
- Thread 2 → Playing the downloaded portion of the video.

Since we have only one logical processor, both threads cannot physically execute at exactly the same moment.

However, the operating system rapidly switches between these two threads using a mechanism called **Context Switching**.

For example:

- 0–5 ms → Thread 1 executes.
- 5–10 ms → Thread 2 executes.
- 10–15 ms → Thread 1 executes.
- 15–20 ms → Thread 2 executes.
- 20–25 ms → Thread 1 executes.
- 25–30 ms → Thread 2 executes.

These timings are just examples.

This switching happens so quickly that it appears both tasks are running simultaneously.

Whenever the downloading thread is waiting for data from the network, the CPU can execute the video playback thread.

This allows us to watch the video while the remaining portion is still downloading.

It improves CPU utilization and makes our application more responsive.

> **Note:** Multithreading on a single logical processor does not necessarily reduce the total execution time. However, it can improve responsiveness and reduce the time spent waiting for I/O operations.

This concept is called **Concurrency**.

## 6. What is Context Switching?

Context switching is the process of saving the current execution state of one thread and switching the CPU to another thread.

When the operating system switches from one thread to another, it performs the following operations:

1. Saves the current execution state of the running thread.
2. Selects another thread that is ready to execute.
3. Restores the execution state of the selected thread.
4. Continues executing that thread from where it previously stopped.

This process happens very quickly and can occur many times per second.

Context switching allows multiple threads and processes to share CPU time.

> **Note:** Context switching also consumes some CPU time because the operating system needs to save and restore execution states.

## 7. What is Concurrency?

Concurrency is the ability to handle multiple tasks during overlapping periods of time.

Suppose we have:

- 1 CPU core.
- 1 logical processor.
- 3 threads.

Since we have only one logical processor, only one thread can execute at a particular moment.

However, the operating system rapidly switches between these threads, allowing all of them to make progress.

### Example

- 0–5 ms → Thread 1
- 5–10 ms → Thread 2
- 10–15 ms → Thread 3
- 15–20 ms → Thread 1
- 20–25 ms → Thread 2
- 25–30 ms → Thread 3

Although only one thread is executing at a particular moment, all three tasks are making progress over time.

This makes our application more responsive and improves the user experience.

### Real-Life Example

Suppose there is only one chef in a restaurant who needs to prepare three dishes.

- The chef starts cooking rice.
- While the rice is cooking, the chef starts cutting vegetables.
- While the vegetables are boiling, the chef starts preparing soup.
- The chef keeps switching between these tasks until all the dishes are ready.

Here, one chef is managing multiple tasks by switching between them.

This is called **Concurrency**.

### Important Points

- Concurrency can be achieved with a single CPU core.
- It can also be achieved with multiple CPU cores.
- Multiple tasks make progress during overlapping periods.
- Tasks do not necessarily execute at exactly the same moment.
- Concurrency can be achieved using context switching or asynchronous programming.
- It improves application responsiveness.

## 8. What is Parallelism?

Parallelism is the simultaneous execution of multiple tasks using multiple processing units.

Suppose we have:

- 6 CPU cores.
- 6 logical processors.
- 9 threads ready to execute.

At a particular moment, six threads can execute simultaneously on six different cores.

### First Time Slot

- Core 1 → Thread 1
- Core 2 → Thread 2
- Core 3 → Thread 3
- Core 4 → Thread 4
- Core 5 → Thread 5
- Core 6 → Thread 6

The remaining three threads (Thread 7, Thread 8 and Thread 9) are waiting for CPU time.

The operating system can then perform context switching to give the remaining threads an opportunity to execute.

### Second Time Slot

- Core 1 → Thread 7
- Core 2 → Thread 8
- Core 3 → Thread 9
- Core 4 → Thread 4
- Core 5 → Thread 5
- Core 6 → Thread 6

Now, Thread 1, Thread 2 and Thread 3 are waiting for their next opportunity to execute.

In this example, we achieve both **Concurrency and Parallelism**.

- **Concurrency** because all nine threads make progress over time.
- **Parallelism** because six threads execute simultaneously.

### Real-Life Example

Suppose there are three chefs in a restaurant, and each chef is preparing a different dish.

- Chef 1 → Cooking rice.
- Chef 2 → Preparing vegetables.
- Chef 3 → Preparing soup.

All three chefs are working at exactly the same time.

This is called **Parallelism**.

## 9. Difference Between Concurrency and Parallelism

### Concurrency

- Multiple tasks make progress during overlapping periods.
- It can be achieved using a single logical processor.
- Tasks may execute one after another through context switching.
- It helps improve application responsiveness.
- It does not necessarily improve computational speed.
- Example: One chef managing multiple dishes.

### Parallelism

- Multiple tasks execute at exactly the same time.
- It requires multiple execution resources.
- Different tasks can execute on different CPU cores simultaneously.
- It can improve computational performance.
- It can reduce the total execution time of independent tasks.
- Example: Multiple chefs preparing different dishes simultaneously.

> **Concurrency is about dealing with multiple things at once.**
>
> **Parallelism is about doing multiple things at once.**

## 10. Is Node.js Single-Threaded or Multi-Threaded?

Node.js is a multi-threaded runtime, but JavaScript execution is single-threaded by default.

When we execute a JavaScript file using Node.js, our JavaScript code normally runs on a single thread called the **Main Thread**.

However, Node.js internally uses multiple threads to perform certain operations.

Node.js uses a library called **libuv**, which provides an event loop and a thread pool to handle asynchronous operations.

### Main Thread

The main thread is responsible for executing:

- JavaScript code.
- Loops.
- Functions.
- Synchronous operations.
- JavaScript callbacks.
- The event loop.

### Thread Pool

Node.js uses the libuv thread pool to handle certain asynchronous operations, such as:

- File system operations.
- Certain cryptographic operations.
- Certain DNS operations.
- Compression and decompression operations.

Network operations are generally handled using asynchronous I/O mechanisms provided by the operating system.

### Can We Create Multiple Threads in Node.js?

Yes, Node.js provides a built-in module called `worker_threads`, which allows us to create additional threads and execute JavaScript code in parallel.

```javascript
const { Worker } = require("node:worker_threads");

const worker = new Worker("./worker.js");
```

Worker threads are particularly useful for CPU-intensive tasks, such as:

- Heavy mathematical calculations.
- Image processing.
- Video processing.
- Large data processing.

> **Note:** Node.js can achieve concurrency through its event loop and asynchronous operations, and parallelism through worker threads.

## 11. How Can My Computer Handle Hundreds of Threads?

Suppose my computer has:

- 4 Physical Cores.
- 8 Logical Processors.
- 213 Software Threads.

Even though my computer has only 8 logical processors, it can manage hundreds or thousands of software threads.

At any particular moment, up to 8 software threads can execute simultaneously on my CPU.

The remaining threads may be:

- Waiting for CPU time.
- Waiting for network requests.
- Waiting for file system operations.
- Waiting for user input.
- In a sleeping state.
- Waiting for other resources.

The operating system manages these threads through thread scheduling and context switching.

This is how our computer can handle hundreds of threads even when we have a limited number of CPU cores.

## 12. Quick Revision

- **Program:** A set of instructions stored on disk.
- **Process:** A running instance of a program.
- **Thread:** A worker or unit of execution within a process.
- **Core:** A physical processing unit inside a CPU.
- **Logical Processor:** A hardware execution context that the operating system can schedule a thread on.
- **Multithreading:** Using multiple threads within a single process.
- **Context Switching:** Saving the execution state of one thread and switching to another.
- **Concurrency:** Multiple tasks making progress during overlapping periods.
- **Parallelism:** Multiple tasks executing at exactly the same time.
- **Thread Scheduling:** The mechanism used by the operating system to decide which thread executes, when it executes and for how long.

## Key Takeaways

- A process owns resources.
- A thread executes instructions.
- A CPU core performs computations.
- The operating system schedules threads on logical processors.
- A single process can have multiple threads.
- A single thread can execute on only one logical processor at a time.
- Multiple threads of the same process can execute on different cores simultaneously.
- Threads belonging to the same process share memory and resources.
- Concurrency is possible even with a single logical processor.
- Parallelism requires multiple execution resources.
- Concurrency and parallelism can exist together.
- Node.js is a multi-threaded runtime, while JavaScript execution is single-threaded by default.