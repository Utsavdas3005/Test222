/*---------------------------------------------------------------------
 *	Copyright (c) 2024 Veeva Systems Inc.  All Rights Reserved.
 *	This code is based on pre-existing content developed and
 *	owned by Veeva Systems Inc. and may only be used in connection
 *	with the deliverable with which it was provided to Customer.
 *---------------------------------------------------------------------
 */

package com.veeva.vault.server;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import com.veeva.vault.handlers.IntegrationHandler;
import com.veeva.vault.models.IntegrationRequest;
import com.veeva.vault.models.IntegrationResponse;
import org.apache.log4j.Logger;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

/**
 * Simple HTTP server wrapper for Vault Toolbox backend
 * Allows running the Lambda function as a local HTTP server
 */
public class HttpServerWrapper {
    private static final Logger LOGGER = Logger.getLogger(HttpServerWrapper.class);
    private static final int DEFAULT_PORT = 8080;
    private static final ObjectMapper objectMapper = new ObjectMapper();

    public static void main(String[] args) {
        int port = DEFAULT_PORT;
        
        // Allow port to be specified as command line argument
        if (args.length > 0) {
            try {
                port = Integer.parseInt(args[0]);
            } catch (NumberFormatException e) {
                LOGGER.warn("Invalid port number, using default: " + DEFAULT_PORT);
            }
        }

        try {
            HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
            
            // Create API endpoint
            server.createContext("/api", new ApiHandler());
            server.createContext("/health", new HealthCheckHandler());
            
            server.setExecutor(null); // Use default executor
            
            System.out.println("========================================");
            System.out.println("Vault Toolbox Backend HTTP Server");
            System.out.println("========================================");
            System.out.println("Server started successfully!");
            System.out.println("Listening on: http://localhost:" + port);
            System.out.println("API Endpoint: http://localhost:" + port + "/api");
            System.out.println("Health Check: http://localhost:" + port + "/health");
            System.out.println("========================================");
            System.out.println("Press Ctrl+C to stop the server");
            System.out.println();
            
            LOGGER.info("HTTP Server started on port " + port);
            server.start();
            
        } catch (IOException e) {
            LOGGER.error("Failed to start HTTP server: " + e.getMessage(), e);
            System.err.println("ERROR: Failed to start server on port " + port);
            System.err.println("Make sure the port is not already in use.");
            System.exit(1);
        }
    }

    /**
     * Handler for the main API endpoint
     */
    static class ApiHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            LOGGER.debug("Received request: " + exchange.getRequestMethod() + " " + exchange.getRequestURI());
            
            // Enable CORS for frontend access
            exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
            exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "POST, OPTIONS");
            exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type, Authorization");
            exchange.getResponseHeaders().add("Content-Type", "application/json");

            // Handle OPTIONS preflight request
            if ("OPTIONS".equals(exchange.getRequestMethod())) {
                exchange.sendResponseHeaders(204, -1);
                return;
            }

            // Only accept POST requests
            if (!"POST".equals(exchange.getRequestMethod())) {
                String error = "{\"responseStatus\":\"FAILURE\",\"responseMessage\":\"Method not allowed. Use POST.\"}";
                sendResponse(exchange, 405, error);
                return;
            }

            try {
                // Read request body
                InputStream is = exchange.getRequestBody();
                String body = new String(is.readAllBytes(), StandardCharsets.UTF_8);
                LOGGER.debug("Request body: " + body);
                
                // Parse JSON to IntegrationRequest
                IntegrationRequest request = objectMapper.readValue(body, IntegrationRequest.class);
                
                // Process request using existing Lambda handler logic
                IntegrationHandler handler = new IntegrationHandler(request);
                IntegrationResponse response = handler.process();
                
                // Convert response to JSON
                String jsonResponse = objectMapper.writeValueAsString(response);
                LOGGER.debug("Response: " + jsonResponse);
                
                // Send successful response
                sendResponse(exchange, 200, jsonResponse);
                
            } catch (Exception e) {
                LOGGER.error("Error processing request: " + e.getMessage(), e);
                String error = "{\"responseStatus\":\"FAILURE\",\"responseMessage\":\"" + 
                              escapeJson(e.getMessage()) + "\"}";
                sendResponse(exchange, 500, error);
            }
        }
    }

    /**
     * Handler for health check endpoint
     */
    static class HealthCheckHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String response = "{\"status\":\"OK\",\"service\":\"Vault Toolbox Backend\"}";
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            sendResponse(exchange, 200, response);
        }
    }

    /**
     * Helper method to send HTTP response
     */
    private static void sendResponse(HttpExchange exchange, int statusCode, String response) throws IOException {
        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(statusCode, bytes.length);
        OutputStream os = exchange.getResponseBody();
        os.write(bytes);
        os.close();
    }

    /**
     * Helper method to escape JSON strings
     */
    private static String escapeJson(String str) {
        if (str == null) return "";
        return str.replace("\\", "\\\\")
                  .replace("\"", "\\\"")
                  .replace("\n", "\\n")
                  .replace("\r", "\\r")
                  .replace("\t", "\\t");
    }
}
