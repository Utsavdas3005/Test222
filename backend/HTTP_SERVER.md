# Running Backend as HTTP Server

## Current Architecture

The Vault Toolbox backend is designed as an **AWS Lambda function**:

```
Frontend (React) → AWS Lambda (Java) → Veeva Vault API
```

The frontend makes POST requests to the Lambda URL configured in `.env`:
```
DEVELOPER_TOOLBOX_LAMBDA_URL={YOUR_AWS_LAMBDA_URL}
```

## Problem

The current JAR (`vault-toolbox-25.1.0.jar`) is designed to run as:
1. **AWS Lambda function** (for frontend integration)
2. **CLI tool** (for command-line usage)

It **cannot** run as a standalone HTTP server without modifications.

## Solutions

### Option 1: Use AWS Lambda (Recommended for Production)

Deploy the backend to AWS Lambda and configure the frontend:

1. **Deploy to AWS Lambda:**
   - Upload `vault-toolbox-25.1.0.jar` to AWS Lambda
   - Set handler: `com.veeva.vault.handlers.LambdaHandler::handleRequest`
   - Configure API Gateway to expose HTTP endpoint

2. **Configure Frontend:**
   ```bash
   cd frontend
   # Edit .env file
   DEVELOPER_TOOLBOX_LAMBDA_URL=https://your-api-gateway-url.amazonaws.com/prod
   ```

3. **Run Frontend:**
   ```bash
   npm start
   ```

### Option 2: Add HTTP Server Support (Requires Code Changes)

To run the backend as a local HTTP server, you need to:

1. **Add HTTP server dependency** to `pom.xml`:
   ```xml
   <dependency>
       <groupId>com.sun.net.httpserver</groupId>
       <artifactId>http</artifactId>
       <version>20070405</version>
   </dependency>
   ```
   Or use a framework like:
   - **Spark Java** (lightweight)
   - **Spring Boot** (full-featured)
   - **Javalin** (modern & simple)

2. **Create HTTP server wrapper** that:
   - Listens on a port (e.g., 8080)
   - Accepts POST requests
   - Parses JSON body into `IntegrationRequest`
   - Calls `IntegrationHandler.process()`
   - Returns `IntegrationResponse` as JSON

3. **Update frontend** `.env`:
   ```
   DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
   ```

### Option 3: Use the Frontend Without Backend (Limited)

The frontend can work **without** the backend for most features:

**Works without backend:**
- ✅ Login/Authentication
- ✅ Component Editor (MDL)
- ✅ VQL Editor
- ✅ All direct Vault API calls

**Requires backend:**
- ❌ Vault Data Tools (Count/Delete operations)

**To disable backend features:**
1. Comment out or remove the Data Tools menu item
2. Or set a dummy Lambda URL and handle errors gracefully

### Option 4: Create a Simple HTTP Server Wrapper

I can create a minimal HTTP server wrapper using Java's built-in `HttpServer`:

**File: `HttpServerWrapper.java`**
```java
package com.veeva.vault.server;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import com.veeva.vault.handlers.IntegrationHandler;
import com.veeva.vault.models.IntegrationRequest;
import com.veeva.vault.models.IntegrationResponse;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class HttpServerWrapper {
    private static final int PORT = 8080;
    private static final ObjectMapper objectMapper = new ObjectMapper();

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        
        server.createContext("/api", new ApiHandler());
        server.setExecutor(null);
        
        System.out.println("Server started on port " + PORT);
        server.start();
    }

    static class ApiHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            // Enable CORS
            exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
            exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "POST, OPTIONS");
            exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");

            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            if ("POST".equals(exchange.getRequestMethod())) {
                try {
                    // Read request body
                    InputStream is = exchange.getRequestBody();
                    String body = new String(is.readAllBytes(), StandardCharsets.UTF_8);
                    
                    // Parse to IntegrationRequest
                    IntegrationRequest request = objectMapper.readValue(body, IntegrationRequest.class);
                    
                    // Process request
                    IntegrationHandler handler = new IntegrationHandler(request);
                    IntegrationResponse response = handler.process();
                    
                    // Send response
                    String jsonResponse = objectMapper.writeValueAsString(response);
                    exchange.getResponseHeaders().add("Content-Type", "application/json");
                    exchange.sendResponseHeaders(200, jsonResponse.getBytes().length);
                    
                    OutputStream os = exchange.getResponseBody();
                    os.write(jsonResponse.getBytes());
                    os.close();
                    
                } catch (Exception e) {
                    String error = "{\"responseStatus\":\"FAILURE\",\"responseMessage\":\"" + e.getMessage() + "\"}";
                    exchange.sendResponseHeaders(500, error.getBytes().length);
                    OutputStream os = exchange.getResponseBody();
                    os.write(error.getBytes());
                    os.close();
                }
            } else {
                exchange.sendResponseHeaders(405, -1);
            }
        }
    }
}
```

**To use this:**
1. Add the file to `src/main/java/com/veeva/vault/server/`
2. Update `pom.xml` main class to `HttpServerWrapper`
3. Rebuild: `mvn clean package`
4. Run: `java -jar vault-toolbox-25.1.0.jar`
5. Update frontend `.env`: `DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api`

## Recommendation

**For Development:**
- Use **Option 3** (frontend without backend) for most features
- Use CLI tool directly for Data Tools testing

**For Production:**
- Use **Option 1** (AWS Lambda) as designed

**For Local Full-Stack Development:**
- Implement **Option 4** (HTTP server wrapper)

## Frontend Configuration

The frontend expects this environment variable:

**File: `frontend/.env`**
```
DEVELOPER_TOOLBOX_LAMBDA_URL=https://your-backend-url.com/api
```

**For local development:**
```
DEVELOPER_TOOLBOX_LAMBDA_URL=http://localhost:8080/api
```

**To check frontend usage:**
- See: `frontend/src/app/services/ApiService.js` (line 1, 43-61)
- See: `frontend/src/app/hooks/data-tools/useDataTools.js` (line 4, 28, 62)

## What the Backend Does

The backend is only used for **Vault Data Tools**:
- Count Objects
- Count Documents  
- Delete Objects (non-production)
- Delete Documents (non-production)

All other features (Component Editor, VQL Editor, etc.) call Vault API directly from the frontend.

## Next Steps

Choose your approach:
1. Deploy to AWS Lambda (production-ready)
2. Add HTTP server code (requires development)
3. Use frontend without backend (limited features)
4. Use CLI tool separately for data operations
