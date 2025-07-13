# 🗄️ MongoDB Setup Guide for भक्ति सागर (Bhakti Sagar)

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
2. **MongoDB** (v5.0 or higher)
3. **npm** or **yarn**

## 🚀 Quick Start

### 1. Install MongoDB Locally

#### **macOS (using Homebrew):**
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify installation
mongod --version
```

#### **Ubuntu/Debian:**
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### **Windows:**
1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the setup wizard
3. Start MongoDB as a Windows Service

### 2. Configure Environment Variables

Create a `.env.local` file in your project root:

```env
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/bhakti_sagar

# Admin Authentication (optional)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### 3. Install Dependencies

The required packages are already installed:
- `mongodb` - MongoDB driver
- `mongoose` - MongoDB ODM
- `tsx` - TypeScript execution

### 4. Initialize Database

Run the migration script to set up your database with initial data:

```bash
npm run migrate
```

This will:
- ✅ Connect to MongoDB
- ✅ Create the `bhakti_sagar` database
- ✅ Create the `devotional_content` collection
- ✅ Insert sample devotional content
- ✅ Create database indexes for performance
- ✅ Verify all operations

### 5. Start the Application

```bash
npm run dev
```

Your application will now use MongoDB instead of localStorage!

## 📊 Database Structure

### Collection: `devotional_content`

```typescript
interface DevotionalContentDocument {
  _id: ObjectId;
  title: string;
  slug: string;
  description: string;
  category: 'bhajan' | 'aarti' | 'mantra' | 'shloka' | 'kirtan';
  tags: string[];
  publishedAt: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Indexes Created:
- `slug` (unique)
- `category`
- `publishedAt` (descending)
- Text search on `title`, `description`, `content`

## 🔧 API Endpoints

### Public Content API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/content` | Get all content |
| GET | `/api/content?category=bhajan` | Get content by category |
| GET | `/api/content?limit=5` | Get recent content |
| GET | `/api/content?search=कृष्ण` | Search content |
| GET | `/api/content/[slug]` | Get specific content |

### Admin Content API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/content` | Create new content |
| PUT | `/api/content/[slug]` | Update content |
| DELETE | `/api/content/[slug]` | Delete content |

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Initialize/migrate database
npm run migrate
```

## 📁 MongoDB Files Structure

```
lib/
├── mongodb.ts              # MongoDB connection utility
├── db-service.ts           # Database service layer
├── admin-data-mongodb.ts   # Admin operations (MongoDB)
├── data-mongodb.ts         # Public data functions (MongoDB)
└── data.ts                 # Original interface & mock data

scripts/
└── migrate-to-mongodb.ts   # Database migration script

app/api/
├── content/
│   ├── route.ts           # Content CRUD API
│   └── [slug]/route.ts    # Individual content API
```

## 🔄 Migration from localStorage

The migration script automatically:

1. **Preserves existing data** - All your localStorage data structure is maintained
2. **Adds MongoDB features** - Timestamps, proper IDs, indexing
3. **Maintains compatibility** - Same interfaces, no breaking changes
4. **Adds performance** - Database indexes for fast queries

## 🎯 Features Added

### ✅ **Database Operations**
- Full CRUD operations
- Advanced search functionality
- Category-based filtering
- Pagination support
- Content statistics

### ✅ **Performance**
- Database indexing
- Optimized queries
- Connection pooling
- Error handling

### ✅ **Admin Features**
- Async validation
- Unique slug checking
- Content statistics
- Search functionality

### ✅ **API Layer**
- RESTful endpoints
- Error handling
- Type safety
- Response standardization

## 🔍 Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running:**
   ```bash
   # macOS
   brew services list | grep mongodb
   
   # Ubuntu/Linux
   sudo systemctl status mongod
   
   # Windows
   # Check Services in Task Manager
   ```

2. **Test connection manually:**
   ```bash
   mongosh mongodb://localhost:27017/bhakti_sagar
   ```

3. **Check logs:**
   ```bash
   # macOS
   tail -f /usr/local/var/log/mongodb/mongo.log
   
   # Ubuntu/Linux
   sudo tail -f /var/log/mongodb/mongod.log
   ```

### Common Issues

1. **Port 27017 already in use:**
   - Stop existing MongoDB instances
   - Use a different port in MONGODB_URI

2. **Permission denied:**
   - Ensure MongoDB has proper file permissions
   - Run with appropriate user privileges

3. **Database not found:**
   - Run the migration script: `npm run migrate`
   - Check MONGODB_URI in .env.local

## 🔒 Security Considerations

For production deployment:

1. **Authentication:**
   ```env
   MONGODB_URI=mongodb://username:password@localhost:27017/bhakti_sagar
   ```

2. **Network Security:**
   - Bind MongoDB to specific IPs
   - Use firewall rules
   - Enable SSL/TLS

3. **Database Security:**
   - Create dedicated MongoDB user
   - Enable authentication
   - Regular backups

## 📈 Monitoring

### Database Statistics

Check your content statistics:
```bash
mongosh mongodb://localhost:27017/bhakti_sagar --eval "db.devotional_content.countDocuments()"
```

### Performance Monitoring

View query performance:
```bash
mongosh mongodb://localhost:27017/bhakti_sagar --eval "db.devotional_content.getIndexes()"
```

## 🎉 Success!

Your भक्ति सागर (Bhakti Sagar) website now uses MongoDB for:
- ✅ Persistent data storage
- ✅ Better performance
- ✅ Scalable architecture
- ✅ Advanced search capabilities
- ✅ Professional database management

The website maintains all existing functionality while adding powerful database features! 