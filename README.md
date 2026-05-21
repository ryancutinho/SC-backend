# SocialConnect Backend

A complete Node.js/Express backend for the SocialConnect social media application with MongoDB database.

## Features

✅ User Authentication (Register/Login with JWT)  
✅ Post Management (Create, Read, Delete)  
✅ Media Upload (Image/Video support)  
✅ User Profiles  
✅ Email Notifications  
✅ Password Encryption  

## Project Structure

```
SC-backend/
├── controller/
│   ├── authController.js      # Authentication logic
│   └── postController.js      # Post CRUD operations
├── middleware/
│   ├── authUser.js            # JWT verification
│   └── upload.js              # File upload configuration
├── models/
│   ├── User.js                # User schema
│   └── Post.js                # Post schema
├── routes/
│   ├── authRoutes.js          # Auth endpoints
│   └── postRoutes.js          # Post endpoints
├── services/
│   └── emailSet.js            # Email service
├── uploads/                   # Uploaded media files
├── constants.js               # App constants
├── db.js                      # Database connection
├── index.js                   # Main server file
├── package.json
└── .env
```

## Installation

1. **Clone/Download the project**

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup** - Update `.env` file:
```env
# Database
mongoUrl=mongodb+srv://your_username:your_password@cluster.mongodb.net
DB_NAME=socialconnect

# Server
PORT=5000
SECRETKEY=SocialConnect
SECRET_KEY=SocialConnect

# Email Service
USER_EMAIL=your_email@gmail.com
USER_PASSWORD=your_app_password

# Frontend
FRONTEND_URL=http://localhost:5173
```

### Gmail Setup for Email Notifications:
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the app password in `USER_PASSWORD` in `.env`

## Running the Server

```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/auth`)

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890"
  }
}
```

### Post Routes (`/post`)

#### Create Post
```http
POST /post/create
Authorization: auth-token: jwt_token_here
Content-Type: multipart/form-data

caption: "My awesome post"
location: "New York"
media: [file1.jpg, file2.jpg]
```

#### Get All Posts
```http
GET /post/all
```

#### Get Post by ID
```http
GET /post/:postId
```

#### Delete Post
```http
DELETE /post/:postId
Authorization: auth-token: jwt_token_here
```

## Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Post Schema
```javascript
{
  userId: ObjectId (ref: User, required),
  caption: String (required),
  location: String,
  media: [
    {
      mediaUrl: String
    }
  ],
  likesCount: Number (default: 0),
  commentsCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

## Middleware

### Authentication Middleware (`authUser.js`)
Verifies JWT token in request headers. Token should be sent as:
```
headers: {
  'auth-token': 'your_jwt_token'
}
```

### File Upload Middleware (`upload.js`)
Configures multer for handling file uploads. Saves files to `/uploads` directory.

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcrypt**: Password hashing
- **jsonwebtoken**: JWT authentication
- **multer**: File upload handling
- **nodemailer**: Email service
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables

## Error Handling

All endpoints return standardized responses:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Error details"
}
```

## Security Features

✅ Password hashing with bcrypt  
✅ JWT token authentication  
✅ Protected routes with middleware  
✅ CORS enabled for frontend communication  
✅ Input validation  

## Frontend Integration

The frontend connects to this backend using the base URL from `VITE_BASE_URL` environment variable:
```env
VITE_BASE_URL="http://localhost:5000"
```

Make sure the backend is running before starting the frontend.

## Troubleshooting

### MongoDB Connection Error
- Verify `mongoUrl` in `.env` is correct
- Check MongoDB cluster IP whitelist (add 0.0.0.0/0 for development)
- Ensure database user credentials are correct

### Email Not Sending
- Verify Gmail credentials
- Use App Password, not regular password
- Enable "Less secure app access" if using regular Gmail password

### CORS Error
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check CORS middleware in `index.js`

### Upload Folder Error
- Ensure `/uploads` directory has write permissions
- Directory is auto-created on server start

## Development

For development with auto-reload:
```bash
npm start
```

This uses `--watch` flag to restart on file changes.

## Future Enhancements

- [ ] Like/Unlike posts
- [ ] Comment system
- [ ] Follow/Unfollow users
- [ ] User search
- [ ] Post feed personalization
- [ ] Notifications system
- [ ] Real-time updates with WebSocket
- [ ] Image optimization/compression

## License

ISC

## Support

For issues or questions, please check the code comments or contact the developer.
