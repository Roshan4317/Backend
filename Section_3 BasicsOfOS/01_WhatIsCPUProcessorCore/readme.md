## Why Is It Important to Learn Operating Systems in Backend Development?
When we write JavaScript code in a browser, we have access to various browser resources and APIs, such as:
- Local Storage
- Session Storage
- Cookies
- Document (DOM)
- Browser Networking APIs
## Similarly, when we write JavaScript code using Node.js, we have access to various operating system resources through Node.js APIs, such as:
- File System
- Networking Capabilities
- Environment Variables
- CPU and Memory Information
- Processes and Threads

## If we understand the basics of an operating system and how Node.js interacts with these resources, we can build more efficient, scalable, and robust backend applications.

For example, if we don't know that localStorage exists in the browser, we might never use it. However, once we understand its purpose and functionality, we can use it to improve our applications.

The same concept applies to operating system resources in backend development.

Browser → Browser APIs → Browser Resources

Node.js → Node.js APIs → Operating System Resources

## Misconceptions About the CPU
Many people refer to the entire computer box as the CPU. However, it is actually called a Computer Cabinet (Computer Case).

## Inside the cabinet, there is a square or rectangular circuit board called the Motherboard.

Several hardware components are installed on or connected to the motherboard, such as:
- CPU (Central Processing Unit)
- RAM (Random Access Memory)
- SSD (Solid State Drive)
- GPU (Graphics Processing Unit)
- CMOS Battery
CPU vs Processor
CPU and processor are commonly used interchangeably.

## We often mistakenly refer to the cabinet as the CPU and the actual CPU mounted on the motherboard as the processor.

## CMOS Battery
The CMOS battery provides power to the real-time clock (RTC), allowing the computer to keep track of the date and time even when it is turned off and disconnected from external power.
On some systems, it also helps retain BIOS settings.

## What Are CPU Cores?
A core is an individual processing unit inside a CPU that can execute instructions independently.

CPU cores are extremely small and are located inside the processor chip.

## Single-Core Processor
Older computers commonly had only one physical core inside the processor.

A single-core processor typically executes one thread at a time. However, it can handle multiple tasks by rapidly switching between them. This is called Context Switching.

## Multi-Core Processor
Modern processors contain multiple cores that can execute different tasks simultaneously and independently.

## What Are Logical Cores?
A logical core is a processing unit that the operating system recognizes and can schedule work on.

## Modern processor technology allows a single physical core to handle multiple threads simultaneously. This technology is called Simultaneous Multithreading (SMT).

For example, if a processor has 4 physical cores and each core supports 2 hardware threads, the operating system will recognize 8 logical cores.
4 Physical Cores × 2 Threads = 8 Logical Cores

## Note: Having 8 logical cores does not necessarily provide the same performance as having 8 physical cores because logical cores on the same physical core share hardware resources.


## My computer has 4 physical cores and 8 logical processors.

This means my CPU has 4 actual physical processing units, and each physical core can handle 2 threads simultaneously using a technology called Simultaneous Multithreading (SMT).

Therefore, the operating system recognizes 8 logical processors. However, each pair of logical processors shares the hardware resources of one physical core.

This improves CPU efficiency and multitasking performance, but it does not double the actual processing power of the CPU.