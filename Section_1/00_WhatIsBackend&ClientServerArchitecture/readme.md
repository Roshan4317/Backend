## What is Backend?

Whenever we open YouTube, we see different elements on the user interface (UI), such as videos, thumbnails, titles, comments, and recommendations. All these visual elements are part of the **frontend**.

But have you ever wondered what happens when we click on a video? How does the video load, and where does it come from?

Well, the backend handles the logic and data processing behind the application.

YouTube stores video information and manages video files using backend systems and storage infrastructure.

The backend also provides APIs (Application Programming Interfaces) that allow the frontend to communicate with it.

When we click on a video's thumbnail, our browser sends an HTTP request to YouTube's servers using an API endpoint. The backend processes the request, retrieves the necessary information, and sends a response via HTTP network.

The browser then uses that response to display the video and its related information.

This is how the frontend and backend communicate with each other over the internet.

## What is server (backend)?
- A server is a computer or system that provides resources, data, services, or programs to other computers, known as clients, over a network. It handles requests from clients, processes them, and sends back the appropriate responses. We call backend as a Server as well.

## What is client (frontend)?
- A client is a computer or software that requests services, resources, or data from a server over a network. It interacts with the server by sending requests and receiving responses, typically through a web browser, application, or other interface.


Node.js allows us to build backend applications and create HTTP servers. We can use it to develop APIs that enable communication between the client and the server. The client sends a request to an API endpoint, and the server processes the request, retrieves the required information, and sends a response back to the client, usually in JSON format.