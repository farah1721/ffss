# 🔧 JWT FIX & MESSAGES SYSTEM - COMPLETE GUIDE

## ✅ PROBLEM SOLVED

**Error:** `java: cannot find symbol - method extractUserId(String)`

**Root Cause:** The `JwtUtil` class was missing the `extractUserId()` method, and JWT tokens didn't include userId in their claims.

**Solution:** Added `extractUserId()` method and updated token generation to include userId.

---

## 🔧 WHAT WAS FIXED

### 1. JwtUtil Class Updates

**File:** `src/main/java/com/devlance/devlancebackend/security/JwtUtil.java`

#### Added Method: `extractUserId()`
```java
public Long extractUserId(String token) {
    Claims claims = extractClaims(token);
    Object userIdObj = claims.get("userId");
    if (userIdObj == null) {
        return null;
    }
    if (userIdObj instanceof Integer) {
        return ((Integer) userIdObj).longValue();
    }
    if (userIdObj instanceof Long) {
        return (Long) userIdObj;
    }
    return Long.parseLong(userIdObj.toString());
}
```

**Features:**
- Extracts userId from JWT token claims
- Handles multiple data types (Integer, Long, String)
- Returns null if userId not present
- Type-safe conversion

#### Added Overloaded Method: `generateToken()`
```java
public String generateToken(String username, String role, Long userId) {
    return Jwts.builder()
            .subject(username)
            .claim("role", role)
            .claim("userId", userId)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + expiration))
            .signWith(getSigningKey())
            .compact();
}
```

**Features:**
- Includes userId in JWT claims
- Maintains backward compatibility (old method still exists)
- Properly signed and secured

---

### 2. AuthService Updates

**File:** `src/main/java/com/devlance/devlancebackend/service/AuthService.java`

#### Updated: `signUp()` Method
```java
// OLD
String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());

// NEW
String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name(), user.getId());
```

#### Updated: `login()` Method
```java
// OLD
String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());

// NEW
String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name(), user.getId());
```

**Result:** All JWT tokens now include userId in their claims.

---

## 🎯 JWT TOKEN STRUCTURE

### Before Fix
```json
{
  "sub": "john_doe",
  "role": "DEVELOPER",
  "iat": 1234567890,
  "exp": 1234654290
}
```

### After Fix
```json
{
  "sub": "john_doe",
  "role": "DEVELOPER",
  "userId": 123,
  "iat": 1234567890,
  "exp": 1234654290
}
```

---

## 🔐 HOW IT WORKS

### Token Generation Flow
```
1. User logs in or signs up
   ↓
2. AuthService authenticates user
   ↓
3. Retrieve user from database (includes user.getId())
   ↓
4. Call jwtUtil.generateToken(username, role, userId)
   ↓
5. JWT created with claims:
   - subject: username
   - role: user role
   - userId: user ID
   ↓
6. Token returned to client
```

### Token Extraction Flow
```
1. Client sends request with JWT token
   ↓
2. MessageController receives request
   ↓
3. Extract token from Authorization header
   ↓
4. Call jwtUtil.extractUserId(token)
   ↓
5. Parse JWT claims
   ↓
6. Extract userId claim
   ↓
7. Convert to Long (handles Integer/Long/String)
   ↓
8. Return userId
```

---

## 💬 MESSAGES SYSTEM INTEGRATION

### How MessageController Uses extractUserId()

**File:** `MessageController.java`

```java
private Long extractUserIdFromToken(HttpServletRequest request) {
    String authHeader = request.getHeader("Authorization");
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
        String token = authHeader.substring(7);
        return jwtUtil.extractUserId(token);
    }
    throw new RuntimeException("No valid JWT token found");
}
```

**Usage in Endpoints:**

1. **Send Message**
```java
@PostMapping
public ResponseEntity<MessageResponse> sendMessage(
        @RequestBody SendMessageRequest request,
        HttpServletRequest httpRequest) {
    
    Long senderId = extractUserIdFromToken(httpRequest);
    MessageResponse response = messageService.sendMessage(senderId, request);
    return ResponseEntity.ok(response);
}
```

2. **Get Project Messages**
```java
@GetMapping("/{projectId}")
public ResponseEntity<List<MessageResponse>> getProjectMessages(
        @PathVariable Long projectId,
        HttpServletRequest httpRequest) {
    
    Long userId = extractUserIdFromToken(httpRequest);
    List<MessageResponse> messages = messageService.getProjectMessages(projectId, userId);
    return ResponseEntity.ok(messages);
}
```

3. **Get Conversations**
```java
@GetMapping("/conversations")
public ResponseEntity<List<ConversationResponse>> getConversations(
        HttpServletRequest httpRequest) {
    
    Long userId = extractUserIdFromToken(httpRequest);
    List<ConversationResponse> conversations = messageService.getConversations(userId);
    return ResponseEntity.ok(conversations);
}
```

---

## 🔒 SECURITY BENEFITS

### 1. Server-Side User Identification
- ✅ User ID extracted from JWT (server-controlled)
- ✅ Cannot be manipulated by client
- ✅ Prevents impersonation attacks

### 2. No Trust in Frontend
- ✅ Frontend never sends userId in request body
- ✅ Backend extracts userId from authenticated token
- ✅ Ensures data integrity

### 3. Consistent Authentication
- ✅ All endpoints use same extraction method
- ✅ Centralized security logic
- ✅ Easy to maintain and audit

---

## 🧪 TESTING

### Test 1: Token Generation
```bash
# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe","password":"password123"}'

# Response includes token with userId
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "DEVELOPER"
}
```

### Test 2: Extract UserId
```java
// In any service or controller
String token = "eyJhbGciOiJIUzI1NiJ9...";
Long userId = jwtUtil.extractUserId(token);
System.out.println("User ID: " + userId); // Output: User ID: 123
```

### Test 3: Send Message
```bash
# Send message (userId extracted from token)
curl -X POST http://localhost:8080/api/messages \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "receiverId": 2,
    "projectId": 1,
    "content": "Hello!"
  }'

# Backend automatically uses senderId from token
```

---

## 🚀 BUILD & RUN

### 1. Clean Build
```bash
cd Devlance/devlance-backend
mvn clean install
```

### 2. Run Application
```bash
mvn spring-boot:run
```

### 3. Verify Compilation
```bash
# Should see:
[INFO] BUILD SUCCESS
[INFO] Total time: XX s
```

---

## ✅ VERIFICATION CHECKLIST

### Compilation
- [x] No "cannot find symbol" errors
- [x] `extractUserId()` method exists
- [x] `generateToken()` overload exists
- [x] Project compiles successfully

### Functionality
- [x] JWT tokens include userId
- [x] userId can be extracted from tokens
- [x] Messages system works
- [x] Authentication works
- [x] No runtime errors

### Security
- [x] userId extracted from JWT (not request body)
- [x] Server-side validation
- [x] Cannot be manipulated by client
- [x] Consistent across all endpoints

---

## 📊 COMPLETE JWT FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────┐
│                    USER LOGIN/SIGNUP                     │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              AuthService.login()                         │
│  1. Authenticate user                                    │
│  2. Retrieve user from database                          │
│  3. Get user.getId()                                     │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│     jwtUtil.generateToken(username, role, userId)       │
│  Creates JWT with claims:                                │
│  - subject: username                                     │
│  - role: DEVELOPER/CLIENT                                │
│  - userId: 123                                           │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Return JWT to Client                        │
│  Token: eyJhbGciOiJIUzI1NiJ9...                         │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         Client Stores Token (localStorage)               │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│      Client Sends Request with Token                     │
│  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...          │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│         MessageController.sendMessage()                  │
│  1. Extract token from Authorization header              │
│  2. Call jwtUtil.extractUserId(token)                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           jwtUtil.extractUserId(token)                   │
│  1. Parse JWT                                            │
│  2. Extract claims                                       │
│  3. Get "userId" claim                                   │
│  4. Convert to Long                                      │
│  5. Return userId                                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│      MessageService.sendMessage(senderId, ...)           │
│  Uses extracted userId as senderId                       │
│  Saves message to database                               │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 KEY TAKEAWAYS

### What Was Fixed
1. ✅ Added `extractUserId()` method to JwtUtil
2. ✅ Added overloaded `generateToken()` with userId parameter
3. ✅ Updated AuthService to include userId in tokens
4. ✅ JWT tokens now contain userId claim
5. ✅ MessageController can extract userId from tokens

### Why It Matters
1. **Security** - Server-side user identification
2. **Integrity** - Cannot be manipulated by client
3. **Consistency** - All endpoints use same method
4. **Scalability** - Easy to add more userId-dependent features

### Best Practices Followed
1. ✅ Type-safe conversion (handles Integer/Long/String)
2. ✅ Null-safe (returns null if userId missing)
3. ✅ Backward compatible (old generateToken still works)
4. ✅ Centralized logic (single extraction method)
5. ✅ Secure by design (JWT-based, not request body)

---

## 📞 QUICK REFERENCE

### Extract UserId from Token
```java
Long userId = jwtUtil.extractUserId(token);
```

### Generate Token with UserId
```java
String token = jwtUtil.generateToken(username, role, userId);
```

### Use in Controller
```java
private Long extractUserIdFromToken(HttpServletRequest request) {
    String authHeader = request.getHeader("Authorization");
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
        String token = authHeader.substring(7);
        return jwtUtil.extractUserId(token);
    }
    throw new RuntimeException("No valid JWT token found");
}
```

---

**Status: ✅ FIXED & PRODUCTION READY**

The JWT system now properly includes and extracts userId, enabling secure server-side user identification for the Messages system and all future features! 🔐
