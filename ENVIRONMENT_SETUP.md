# Environment Setup Guide

This guide explains how to set up the required environment variables for the Bhakti Sagar website.

## Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

### MongoDB Configuration
```bash
MONGODB_URI=mongodb://localhost:27017/bhakti_sagar
```

### Admin Panel Authentication
```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password_here
```

### Cloudinary Configuration (for Media Uploads)
```bash
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Setup Instructions

### 1. Create Environment File
```bash
cp .env.local.example .env.local  # If example file exists
# OR create .env.local manually
```

### 2. MongoDB Setup
- Install MongoDB locally or use MongoDB Atlas
- Update `MONGODB_URI` with your connection string
- For local MongoDB: `mongodb://localhost:27017/bhakti_sagar`
- For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/bhakti_sagar`

### 3. Admin Credentials
- Set a secure username and password for admin access
- These will be used to login to `/admin/login`

### 4. Cloudinary Setup
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to your dashboard
3. Copy the following values:
   - **Cloud Name**: Found in the dashboard header
   - **API Key**: Found in the API Keys section
   - **API Secret**: Found in the API Keys section (click "Reveal")

### 5. Media Upload Configuration
- All media files will be uploaded to Cloudinary in the `bhakti_sagar` folder
- Supported formats: Images (JPEG, PNG, GIF, WebP), Audio (MP3, WAV, OGG, M4A), Video (MP4, WebM, etc.)
- Maximum file size: 50MB per file
- Maximum files per content: 10 files

## Environment Loading

The application uses the `dotenv` package to load environment variables from `.env.local` in development mode. The configuration is automatically loaded in:

- `lib/cloudinary.ts` - For Cloudinary configuration
- `lib/mongodb.ts` - For MongoDB connection
- `lib/auth.ts` - For admin authentication

## Security Notes

- Never commit `.env.local` to version control
- Use strong passwords for admin access
- Keep your Cloudinary API secret secure
- In production, set environment variables through your hosting platform

## Troubleshooting

### Cloudinary Issues
- Ensure all three Cloudinary variables are set correctly
- Check that your Cloudinary account is active
- Verify API key permissions in Cloudinary dashboard

### MongoDB Issues
- Ensure MongoDB is running locally or Atlas connection is working
- Check connection string format
- Verify database permissions

### Admin Access Issues
- Verify admin credentials are set correctly
- Clear browser localStorage if having login issues
- Check browser console for authentication errors 