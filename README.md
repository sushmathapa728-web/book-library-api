Client Application Setup Instructions

1. Ensure Node.js is installed (v20.10.0 LTS recommended)

2. Start the API server:
   - Navigate to the API folder
   - Run:
  node server.js

   - The API will run on: http://localhost:3000/books
   

3. Start the client application:
   - Open the client folder
   - Open index.html using Live Server (VS Code extension)
     OR open directly in a web browser

4. The application will automatically fetch data from:
   http://localhost:3000/books

5. Ensure the API server is running before opening the client
6. For test
   -npm install --save-dev testcafe
   -npm test