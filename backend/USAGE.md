# Vault Toolbox Backend - Usage Guide

## Command Line Arguments

The backend accepts command-line arguments in the format: `-key value`

### Required Arguments

| Argument | Description | Values |
|----------|-------------|--------|
| `-action` | Action to perform | `COUNT` or `DELETE` |
| `-datatype` | Type of data to process | `ALL`, `OBJECTS`, or `DOCUMENTS` |
| `-vaultdns` | Vault DNS (e.g., mycompany.veevavault.com) | String |

### Authentication (Choose One)

**Option 1: Username & Password**
- `-username` - Your Vault username
- `-password` - Your Vault password

**Option 2: Session ID**
- `-sessionid` - Active Vault session ID

### Optional Arguments

| Argument | Description | Values |
|----------|-------------|--------|
| `-exclude` | Exclude object types | `SYSTEM`, `STANDARD`, `CUSTOM`, `APPLICATION` |
| `-input` | Path to input file with specific objects/documents | File path |
| `-readonly` | Read-only mode (no changes) | `true` or `false` |

---

## Usage Examples

### Example 1: Count All Objects

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -vaultdns mycompany.veevavault.com ^
  -username myuser@company.com ^
  -password mypassword
```

### Example 2: Count All Documents

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype DOCUMENTS ^
  -vaultdns mycompany.veevavault.com ^
  -sessionid 1234567890ABCDEF
```

### Example 3: Count All (Objects + Documents)

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype ALL ^
  -vaultdns mycompany.veevavault.com ^
  -username myuser@company.com ^
  -password mypassword
```

### Example 4: Count Objects (Exclude System Objects)

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -exclude SYSTEM ^
  -vaultdns mycompany.veevavault.com ^
  -username myuser@company.com ^
  -password mypassword
```

### Example 5: Delete Objects (Non-Production Only)

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action DELETE ^
  -datatype OBJECTS ^
  -vaultdns mycompany-sandbox.veevavault.com ^
  -username myuser@company.com ^
  -password mypassword
```

### Example 6: Count Specific Objects from Input File

```bash
java -jar vault-toolbox-25.1.0.jar ^
  -action COUNT ^
  -datatype OBJECTS ^
  -input C:\path\to\objects.csv ^
  -vaultdns mycompany.veevavault.com ^
  -username myuser@company.com ^
  -password mypassword
```

---

## Windows PowerShell Examples

In PowerShell, use backticks (`) for line continuation:

```powershell
java -jar vault-toolbox-25.1.0.jar `
  -action COUNT `
  -datatype OBJECTS `
  -vaultdns mycompany.veevavault.com `
  -username myuser@company.com `
  -password mypassword
```

Or on a single line:

```powershell
java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype OBJECTS -vaultdns mycompany.veevavault.com -username myuser@company.com -password mypassword
```

---

## Using the Run Script

You can also use the `run.bat` script:

```bash
run.bat -action COUNT -datatype OBJECTS -vaultdns mycompany.veevavault.com -username myuser@company.com -password mypassword
```

---

## Actions Explained

### COUNT Action
- Counts records for objects or documents
- Safe to run in production
- Generates a summary report
- Results posted to Vault's File Staging Server

### DELETE Action
- **⚠️ DESTRUCTIVE OPERATION**
- Only works in non-production environments
- Permanently deletes object records or documents
- **Cannot be reversed**
- Use with extreme caution

---

## Data Types

| Data Type | Description |
|-----------|-------------|
| `ALL` | Process both objects and documents |
| `OBJECTS` | Process only object records |
| `DOCUMENTS` | Process only documents |

---

## Exclude Options

When counting or deleting objects, you can exclude certain types:

| Exclude | Description |
|---------|-------------|
| `SYSTEM` | Exclude system objects |
| `STANDARD` | Exclude standard objects |
| `CUSTOM` | Exclude custom objects |
| `APPLICATION` | Exclude application objects |

---

## Input File Format

When using the `-input` parameter, provide a CSV file with object or document IDs:

**For Objects:**
```csv
object_name
product__v
user__sys
custom_object__c
```

**For Documents:**
```csv
document_id
12345
67890
```

---

## Authentication Methods

### Method 1: Username & Password
```bash
-username myuser@company.com -password mypassword
```

### Method 2: Session ID
```bash
-sessionid 1234567890ABCDEF
```

**To get a Session ID:**
1. Log into Vault
2. Open browser developer tools (F12)
3. Go to Application/Storage > Cookies
4. Copy the value of the session cookie

---

## Output

Results are:
1. Logged to the console
2. Posted to Vault's File Staging Server
3. Accessible via Vault UI: Admin > Operations > File Staging

---

## Common Errors

### "Action is required"
You didn't provide the `-action` argument.

**Fix:**
```bash
java -jar vault-toolbox-25.1.0.jar -action COUNT ...
```

### "Unknown action provided"
You provided an invalid action value.

**Valid actions:** `COUNT`, `DELETE`

### Authentication Failed
Check your credentials:
- Verify username/password are correct
- Ensure session ID is still valid
- Check Vault DNS is correct (include .veevavault.com)

### Permission Denied
Ensure your Vault user has:
- **Application > API > Access API** permission
- **Application > File Staging > Access** permission
- Appropriate object/document permissions

---

## Quick Reference

**Minimal COUNT command:**
```bash
java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype OBJECTS -vaultdns mycompany.veevavault.com -username user@company.com -password pass123
```

**Using Session ID:**
```bash
java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype ALL -vaultdns mycompany.veevavault.com -sessionid ABC123XYZ
```

**With exclusions:**
```bash
java -jar vault-toolbox-25.1.0.jar -action COUNT -datatype OBJECTS -exclude SYSTEM -vaultdns mycompany.veevavault.com -username user@company.com -password pass123
```

---

## Safety Notes

1. **Always test in sandbox first**
2. **DELETE actions cannot be undone**
3. **DELETE only works in non-production environments**
4. **Use COUNT first to verify what will be affected**
5. **Keep credentials secure** - don't hardcode in scripts

---

## Need Help?

- Check the [Vault API Documentation](https://developer.veevavault.com/docs/)
- Visit [Vault for Developers community](https://veevaconnect.com/communities/ATeJ3k8lgAA/about)
- Review backend logs for detailed error messages
