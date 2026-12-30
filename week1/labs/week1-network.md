
# Week 01 — Network Investigation

## 1. What happens when a client sends a request?

When a client sends an HTTP request, the server receives
the request, processes it and returns an HTTP response.

For example, when I visit http://localhost:3000/:

1. The browser sends a GET request.
2. The Node.js HTTP server receives the request.
3. The server checks the request method and URL.
4. The server prepares a JSON response.
5. The browser receives and displays the response.

## 2. What is localhost?

Localhost refers to the current computer.

The IP address commonly associated with localhost is
127.0.0.1.

It allows us to test a server locally without deploying
it to the internet.

## 3. What is a port?

A port identifies a particular application or service
receiving network traffic on a computer.

Our TaskFlow API listens on port 3000.

## 4. What is HTTP?

HTTP stands for Hypertext Transfer Protocol.

It defines how clients and servers communicate through
requests and responses.

## 5. What is the difference between GET and POST?

GET is commonly used to request or retrieve information.

POST is commonly used to submit data to a server.

Our Week 01 server currently uses GET routes only.

## 6. What are HTTP status codes?

Status codes describe the result of an HTTP request.

- 200: The request was successful.
- 404: The requested resource was not found.
- 500: An internal server error occurred.

## 7. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight format used to exchange structured
data between applications.

TaskFlow API returns JSON responses.

## 8. What is the difference between a client and a server?

A client sends requests for resources or services.

A server receives those requests, processes them and
sends responses.

In our project, Postman or a browser acts as the client,
while our Node.js application acts as the server.
