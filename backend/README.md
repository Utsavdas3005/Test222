# Vault Toolbox Backend

This is the Java backend for Vault Toolbox, built as an AWS Lambda function that can also run locally as a CLI tool.

## Prerequisites

- **Java 17** or higher
- **Maven 3.6+** for building
- **AWS CLI** (optional, for AWS Lambda deployment)

## Project Structure

- **Language**: Java 17
- **Build Tool**: Maven
- **Main Class**: `com.veeva.vault.handlers.ToolboxHandler`
- **Dependencies**: 
  - Veeva VAPIL (Vault API Library)
  - AWS Lambda Java Core & Events
  - Jackson (JSON processing)
  - OpenCSV
  - Apache Commons IO

## Running the Backend

### Option 1: Run the Pre-built JAR

A pre-built JAR file is already available: `vault-toolbox-25.1.0.jar`

```bash
cd backend
java -jar vault-toolbox-25.1.0.jar [arguments]
```

### Option 2: Build and Run from Source

#### Step 1: Build the Project

```bash
cd backend
mvn clean package
```

This will:
- Compile the Java source code
- Run tests (if any)
- Create a shaded JAR with all dependencies in the `target` directory
- Output: `target/vault-toolbox-25.1.0.jar`

#### Step 2: Run the Application

```bash
java -jar target/vault-toolbox-25.1.0.jar [arguments]
```

### Option 3: Run with Maven

```bash
cd backend
mvn clean compile
mvn exec:java -Dexec.mainClass="com.veeva.vault.handlers.ToolboxHandler" -Dexec.args="[your arguments]"
```

## Available Tools

Based on the code structure, the backend includes:

### Vault Data Tools
- **Count Object Records**: Count records for all or specific objects
- **Count Document Records**: Count documents for all or specific document types
- **Delete Object Records**: Delete object records (non-production only)
- **Delete Document Records**: Delete documents (non-production only)

## Command Line Usage

The backend is designed to be invoked with command-line arguments. The exact argument format depends on the tool being used.

Example structure:
```bash
java -jar vault-toolbox-25.1.0.jar [tool-name] [options]
```

## Environment Variables

The application uses environment variables for configuration. Check the `Environment` class for available options:

- `LOG_LEVEL`: Set logging level (DEBUG, INFO, WARN, ERROR)
- Other Vault-specific configuration variables

## AWS Lambda Deployment

This backend is designed to run as an AWS Lambda function:

### Deploy to AWS Lambda

1. **Build the JAR**:
   ```bash
   mvn clean package
   ```

2. **Upload to AWS Lambda**:
   - Go to AWS Lambda Console
   - Create a new function or update existing
   - Upload `target/vault-toolbox-25.1.0.jar`
   - Set handler: `com.veeva.vault.handlers.ToolboxHandler::handleRequest`
   - Set runtime: Java 17
   - Configure memory and timeout as needed

3. **Configure Environment Variables** in Lambda console

### Test Lambda Function

You can test the Lambda function using AWS CLI:

```bash
aws lambda invoke \
  --function-name vault-toolbox \
  --payload '{"key": "value"}' \
  response.json
```

## Development

### Project Structure

```
backend/
├── pom.xml                          # Maven configuration
├── src/
│   └── main/
│       └── java/
│           └── com/
│               └── veeva/
│                   └── vault/
│                       ├── handlers/
│                       │   └── ToolboxHandler.java    # Main entry point
│                       ├── tools/
│                       │   └── vaultdatatools/        # Data tools implementation
│                       └── Environment.java           # Environment configuration
└── vault-toolbox-25.1.0.jar         # Pre-built JAR
```

### Adding New Tools

1. Create a new handler in the `handlers` package
2. Update `ToolboxHandler.main()` to route to your new handler
3. Rebuild the project

### Maven Commands

```bash
# Clean build artifacts
mvn clean

# Compile source code
mvn compile

# Run tests
mvn test

# Package as JAR
mvn package

# Install to local Maven repository
mvn install

# Skip tests during build
mvn package -DskipTests
```

## Troubleshooting

### Java Version Issues

Ensure you're using Java 17:
```bash
java -version
```

If you have multiple Java versions, set `JAVA_HOME`:
```bash
# Windows
set JAVA_HOME=C:\Program Files\Java\jdk-17

# Linux/Mac
export JAVA_HOME=/path/to/jdk-17
```

### Maven Not Found

Install Maven or use the Maven wrapper if available:
```bash
# Windows
mvnw.cmd clean package

# Linux/Mac
./mvnw clean package
```

### Build Failures

1. **Clear Maven cache**:
   ```bash
   mvn clean
   rm -rf ~/.m2/repository/com/veeva
   mvn package
   ```

2. **Check internet connection** - Maven needs to download dependencies

3. **Verify Java version** - Must be Java 17+

### Runtime Errors

- **ClassNotFoundException**: Ensure you're using the shaded JAR from `target/` directory
- **Permission Errors**: Check Vault API credentials and permissions
- **Connection Errors**: Verify network access to Vault servers

## Integration with Frontend

The frontend Chrome extension/standalone app can invoke this backend in two ways:

1. **AWS Lambda** (Production): Frontend makes HTTP requests to AWS Lambda endpoint
2. **Local CLI** (Development): Can be invoked locally for testing

## Support

For issues and questions:
- Check the [Vault for Developers community](https://veevaconnect.com/communities/ATeJ3k8lgAA/about) on Veeva Connect
- Review [Veeva Vault API documentation](https://developer.veevavault.com/docs/)
- Check [VAPIL documentation](https://github.com/veeva/vault-api-library)

## License

See the LICENSE file in the root directory.
