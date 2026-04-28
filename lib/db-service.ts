import { getDatabase } from './mongodb';
import { DevotionalContent } from './data';
import { MediaFile } from './cloudinary';
import { ObjectId } from 'mongodb';

const COLLECTION_NAME = 'devotional_content';
const CATEGORIES_COLLECTION = 'categories';
const AARTI_SESSIONS_COLLECTION = 'aarti_sessions';
const USERS_COLLECTION = 'users';
const OTPS_COLLECTION = 'otp_sessions';


// User interface
// User interface
export interface User {
  id: string;
  name: string;
  mobile: string;
  role: 'user' | 'admin';
  favorites: string[]; // Array of content IDs
  likedContent?: string[]; // Array of content IDs
  dislikedContent?: string[]; // Array of content IDs
  createdAt: string;
  updatedAt: string;
}

// OTP Session interface
export interface OtpSession {
  mobile: string;
  otp: string;
  expiresAt: Date;
}

// Category interface
export interface Category {
  id: string;
  name: string;
  label: string;
  description: string;
  icon: string;
  iconPublicId?: string; // For Cloudinary icon uploads
  color: string;
  createdAt: string;
  updatedAt: string;
}

// Aarti Session interface - simplified with images included directly
export interface AartiSession {
  id: string;
  title: string;
  slug: string;
  description: string;
  audioFile: MediaFile;
  images: MediaFile[]; // Direct array of image files
  duration: number; // in seconds
  lyrics?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}



// MongoDB Document interfaces
interface UserDocument extends Omit<User, 'id' | 'createdAt' | 'updatedAt'> {
  _id?: ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

interface OtpSessionDocument extends OtpSession {
  _id?: ObjectId;
}

interface DevotionalContentDocument {
  _id?: ObjectId;
  title: string;
  slug: string;
  description: string;
  categoryId: string;
  tags: string[];
  publishedAt: string;
  content: string;
  media?: MediaFile[]; // Optional media files (images, audio, video)
  likes?: number;
  dislikes?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface CategoryDocument extends Omit<Category, 'id' | 'createdAt' | 'updatedAt'> {
  _id?: ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AartiSessionDocument extends Omit<AartiSession, 'id' | 'createdAt' | 'updatedAt'> {
  _id?: ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}




// Convert User document to interface
function documentToUser(doc: UserDocument): User {
  return {
    id: doc._id?.toString() || '',
    name: doc.name,
    mobile: doc.mobile,
    role: doc.role,
    favorites: doc.favorites || [],
    likedContent: doc.likedContent || [],
    dislikedContent: doc.dislikedContent || [],
    createdAt: doc.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: doc.updatedAt?.toISOString() || new Date().toISOString()
  };
}

// Convert MongoDB document to our DevotionalContent interface
function documentToContent(doc: DevotionalContentDocument): DevotionalContent {
  return {
    id: doc._id?.toString() || '',
    title: doc.title,
    slug: doc.slug,
    description: doc.description,
    categoryId: doc.categoryId,
    tags: doc.tags,
    publishedAt: doc.publishedAt,
    content: doc.content,
    media: doc.media,
    likes: doc.likes || 0,
    dislikes: doc.dislikes || 0,
    createdAt: doc.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: doc.updatedAt?.toISOString() || new Date().toISOString()
  };
}

// Convert DevotionalContent to MongoDB document
function contentToDocument(content: Omit<DevotionalContent, 'id'>): Omit<DevotionalContentDocument, '_id'> {
  return {
    title: content.title,
    slug: content.slug,
    description: content.description,
    categoryId: content.categoryId,
    tags: content.tags,
    publishedAt: content.publishedAt,
    content: content.content,
    media: content.media,
    likes: content.likes || 0,
    dislikes: content.dislikes || 0,
    createdAt: new Date(),
    updatedAt: new Date()
  };
}

// Convert MongoDB category document to Category interface
function documentToCategory(doc: CategoryDocument): Category {
  return {
    id: doc._id?.toString() || '',
    name: doc.name,
    label: doc.label,
    description: doc.description,
    icon: doc.icon,
    iconPublicId: doc.iconPublicId,
    color: doc.color,
    createdAt: doc.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: doc.updatedAt?.toISOString() || new Date().toISOString()
  };
}

// Convert Category to MongoDB document
function categoryToDocument(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Omit<CategoryDocument, '_id'> {
  return {
    name: category.name,
    label: category.label,
    description: category.description,
    icon: category.icon,
    iconPublicId: category.iconPublicId,
    color: category.color,
    createdAt: new Date(),
    updatedAt: new Date()
  };
}

// Convert MongoDB aarti session document to AartiSession interface
function documentToAartiSession(doc: AartiSessionDocument): AartiSession {
  return {
    id: doc._id?.toString() || '',
    title: doc.title,
    slug: doc.slug,
    description: doc.description,
    audioFile: doc.audioFile,
    images: doc.images,
    duration: doc.duration,
    lyrics: doc.lyrics,
    isActive: doc.isActive,
    createdAt: doc.createdAt?.toISOString() || new Date().toISOString(),
    updatedAt: doc.updatedAt?.toISOString() || new Date().toISOString()
  };
}

// Convert AartiSession to MongoDB document
function aartiSessionToDocument(session: Omit<AartiSession, 'id' | 'createdAt' | 'updatedAt'>): Omit<AartiSessionDocument, '_id'> {
  return {
    title: session.title,
    slug: session.slug,
    description: session.description,
    audioFile: session.audioFile,
    images: session.images,
    duration: session.duration,
    lyrics: session.lyrics,
    isActive: session.isActive,
    createdAt: new Date(),
    updatedAt: new Date()
  };
}



// Database service class
export class DevotionalContentService {

  // Get all content
  static async getAllContent(): Promise<DevotionalContent[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const documents = await collection
        .find({})
        .sort({ publishedAt: -1, createdAt: -1 })
        .toArray();

      return documents.map(documentToContent);
    } catch (error) {
      console.error('Error fetching all content:', error);
      throw new Error('Failed to fetch content');
    }
  }

  // Get content by slug
  static async getContentBySlug(slug: string): Promise<DevotionalContent | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const document = await collection.findOne({ slug });

      return document ? documentToContent(document) : null;
    } catch (error) {
      console.error('Error fetching content by slug:', error);
      throw new Error('Failed to fetch content');
    }
  }

  // Get content by ID
  static async getContentById(id: string): Promise<DevotionalContent | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const document = await collection.findOne({ _id: new ObjectId(id) });

      return document ? documentToContent(document) : null;
    } catch (error) {
      console.error('Error fetching content by ID:', error);
      throw new Error('Failed to fetch content');
    }
  }

  // Get content by category
  static async getContentByCategory(categoryId: string): Promise<DevotionalContent[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const documents = await collection
        .find({ categoryId })
        .sort({ publishedAt: -1, createdAt: -1 })
        .toArray();

      return documents.map(documentToContent);
    } catch (error) {
      console.error('Error fetching content by category:', error);
      throw new Error('Failed to fetch content');
    }
  }

  // Get recent content
  static async getRecentContent(limit: number = 5): Promise<DevotionalContent[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const documents = await collection
        .find({})
        .sort({ publishedAt: -1, createdAt: -1 })
        .limit(limit)
        .toArray();

      return documents.map(documentToContent);
    } catch (error) {
      console.error('Error fetching recent content:', error);
      throw new Error('Failed to fetch content');
    }
  }

  // Create new content
  static async createContent(content: Omit<DevotionalContent, 'id'>): Promise<DevotionalContent> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      // Check if slug already exists
      const existingContent = await collection.findOne({ slug: content.slug });
      if (existingContent) {
        throw new Error('Content with this slug already exists');
      }

      const document = contentToDocument(content);
      const result = await collection.insertOne(document);

      const newContent = await collection.findOne({ _id: result.insertedId });
      if (!newContent) {
        throw new Error('Failed to retrieve created content');
      }

      return documentToContent(newContent);
    } catch (error) {
      console.error('Error creating content:', error);
      throw error;
    }
  }

  // Update content
  static async updateContent(slug: string, updates: Partial<DevotionalContent>): Promise<DevotionalContent | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      // If updating slug, check for conflicts
      if (updates.slug && updates.slug !== slug) {
        const existingContent = await collection.findOne({ slug: updates.slug });
        if (existingContent) {
          throw new Error('Content with this slug already exists');
        }
      }

      // Create update document with proper types for MongoDB
      const updateDoc: Partial<DevotionalContentDocument> = {
        updatedAt: new Date()
      };

      // Only include fields that should be updated
      if (updates.title) updateDoc.title = updates.title;
      if (updates.slug) updateDoc.slug = updates.slug;
      if (updates.description) updateDoc.description = updates.description;
      if (updates.categoryId) updateDoc.categoryId = updates.categoryId;
      if (updates.tags) updateDoc.tags = updates.tags;
      if (updates.publishedAt) updateDoc.publishedAt = updates.publishedAt;
      if (updates.content) updateDoc.content = updates.content;
      if (updates.media) updateDoc.media = updates.media;

      const result = await collection.findOneAndUpdate(
        { slug },
        { $set: updateDoc },
        { returnDocument: 'after' }
      );

      return result ? documentToContent(result) : null;
    } catch (error) {
      console.error('Error updating content:', error);
      throw error;
    }
  }

  // Update interaction counts (likes/dislikes)
  static async updateInteraction(slug: string, updates: { likes?: number, dislikes?: number }): Promise<DevotionalContent | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const incUpdate: Record<string, number> = {};
      if (updates.likes) incUpdate.likes = updates.likes;
      if (updates.dislikes) incUpdate.dislikes = updates.dislikes;

      if (Object.keys(incUpdate).length === 0) return null;

      const result = await collection.findOneAndUpdate(
        { slug },
        { $inc: incUpdate },
        { returnDocument: 'after' }
      );

      return result ? documentToContent(result) : null;
    } catch (error) {
      console.error('Error updating interaction:', error);
      throw error;
    }
  }

  // Delete content
  static async deleteContent(slug: string): Promise<boolean> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const result = await collection.deleteOne({ slug });

      return result.deletedCount > 0;
    } catch (error) {
      console.error('Error deleting content:', error);
      throw new Error('Failed to delete content');
    }
  }

  // Search content
  static async searchContent(query: string): Promise<DevotionalContent[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const searchRegex = new RegExp(query, 'i');

      const documents = await collection
        .find({
          $or: [
            { title: { $regex: searchRegex } },
            { description: { $regex: searchRegex } },
            { content: { $regex: searchRegex } },
            { tags: { $in: [searchRegex] } }
          ]
        })
        .sort({ publishedAt: -1, createdAt: -1 })
        .toArray();

      return documents.map(documentToContent);
    } catch (error) {
      console.error('Error searching content:', error);
      throw new Error('Failed to search content');
    }
  }

  // Get content statistics
  static async getContentStats() {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      const stats = await collection.aggregate([
        {
          $group: {
            _id: '$categoryId',
            count: { $sum: 1 }
          }
        }
      ]).toArray();

      const total = await collection.countDocuments();

      const categoryStats = stats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {} as Record<string, number>);

      return {
        total,
        categoryStats
      };
    } catch (error) {
      console.error('Error fetching content stats:', error);
      throw new Error('Failed to fetch content statistics');
    }
  }

  // CATEGORY MANAGEMENT METHODS

  // Get all categories
  static async getCategories(): Promise<Category[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);

      const documents = await collection
        .find({})
        .sort({ name: 1 })
        .toArray();

      return documents.map(documentToCategory);
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Failed to fetch categories');
    }
  }

  // Get category by ID
  static async getCategoryById(id: string): Promise<Category | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);

      const document = await collection.findOne({ _id: new ObjectId(id) });

      return document ? documentToCategory(document) : null;
    } catch (error) {
      console.error('Error fetching category by ID:', error);
      throw new Error('Failed to fetch category');
    }
  }

  // Create new category
  static async createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category> {
    try {
      const db = await getDatabase();
      const collection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);

      // Check if category name already exists
      const existingCategory = await collection.findOne({ name: category.name });
      if (existingCategory) {
        throw new Error('Category with this name already exists');
      }

      const document = categoryToDocument(category);
      const result = await collection.insertOne(document);

      const newCategory = await collection.findOne({ _id: result.insertedId });
      if (!newCategory) {
        throw new Error('Failed to retrieve created category');
      }

      return documentToCategory(newCategory);
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  // Update category
  static async updateCategory(id: string, updates: Partial<Category>): Promise<Category | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);

      // If updating name, check for conflicts
      if (updates.name) {
        const existingCategory = await collection.findOne({
          name: updates.name,
          _id: { $ne: new ObjectId(id) }
        });
        if (existingCategory) {
          throw new Error('Category with this name already exists');
        }
      }

      // Create update document with proper types
      const updateDoc: Partial<CategoryDocument> = {
        updatedAt: new Date()
      };

      // Only include fields that should be updated
      if (updates.name) updateDoc.name = updates.name;
      if (updates.label) updateDoc.label = updates.label;
      if (updates.description) updateDoc.description = updates.description;
      if (updates.icon) updateDoc.icon = updates.icon;
      if (updates.iconPublicId) updateDoc.iconPublicId = updates.iconPublicId;
      if (updates.color) updateDoc.color = updates.color;

      const result = await collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateDoc },
        { returnDocument: 'after' }
      );

      return result ? documentToCategory(result) : null;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  }

  // Delete category
  static async deleteCategory(id: string): Promise<boolean> {
    try {
      const db = await getDatabase();
      const categoriesCollection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);
      const contentCollection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);

      // Check if category is being used by any content
      const contentUsingCategory = await contentCollection.findOne({
        categoryId: id
      });
      if (contentUsingCategory) {
        throw new Error('Cannot delete category that is being used by content');
      }

      const result = await categoriesCollection.deleteOne({ _id: new ObjectId(id) });

      return result.deletedCount > 0;
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }

  // Initialize database with sample data
  static async initializeDatabase(sampleData: DevotionalContent[]): Promise<void> {
    try {
      const db = await getDatabase();
      const collection = db.collection<DevotionalContentDocument>(COLLECTION_NAME);
      const categoriesCollection = db.collection<CategoryDocument>(CATEGORIES_COLLECTION);

      // Check if collection already has data
      const count = await collection.countDocuments();
      if (count > 0) {
        console.log('Database already has data, skipping initialization');
        return;
      }

      // Initialize default categories
      const defaultCategories = [
        { name: 'bhajan', label: 'भजन', description: 'भक्ति गीत', icon: '🙏', color: 'blue' },
        { name: 'aarti', label: 'आरती', description: 'पूजा गीत', icon: '🪔', color: 'orange' },
        { name: 'mantra', label: 'मंत्र', description: 'पवित्र मंत्र', icon: '📿', color: 'red' },
        { name: 'shloka', label: 'श्लोक', description: 'संस्कृत श्लोक', icon: '📜', color: 'purple' },
        { name: 'kirtan', label: 'कीर्तन', description: 'भक्ति कीर्तन', icon: '🎵', color: 'green' }
      ];

      const categoryDocuments = defaultCategories.map(categoryToDocument);
      await categoriesCollection.insertMany(categoryDocuments);

      // Convert sample data to documents
      const documents = sampleData.map(content => contentToDocument(content));

      // Insert sample data
      await collection.insertMany(documents);

      // Create indexes for better performance
      await collection.createIndex({ slug: 1 }, { unique: true });
      await collection.createIndex({ categoryId: 1 });
      await collection.createIndex({ publishedAt: -1 });
      await collection.createIndex({ title: 'text', description: 'text', content: 'text' });

      await categoriesCollection.createIndex({ name: 1 }, { unique: true });

      console.log(`✅ Database initialized with ${sampleData.length} documents and ${defaultCategories.length} categories`);
    } catch (error) {
      console.error('Error initializing database:', error);
      throw new Error('Failed to initialize database');
    }
  }

  // AARTI SESSION MANAGEMENT METHODS

  // Get all aarti sessions
  static async getAartiSessions(): Promise<AartiSession[]> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      const documents = await collection
        .find({ isActive: true })
        .sort({ createdAt: -1 })
        .toArray();

      return documents.map(documentToAartiSession);
    } catch (error) {
      console.error('Error fetching aarti sessions:', error);
      throw new Error('Failed to fetch aarti sessions');
    }
  }

  // Get aarti session by ID
  static async getAartiSessionById(id: string): Promise<AartiSession | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      const document = await collection.findOne({ _id: new ObjectId(id) });

      return document ? documentToAartiSession(document) : null;
    } catch (error) {
      console.error('Error fetching aarti session by ID:', error);
      throw new Error('Failed to fetch aarti session');
    }
  }

  // Get aarti session by slug
  static async getAartiSessionBySlug(slug: string): Promise<AartiSession | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      const document = await collection.findOne({ slug, isActive: true });

      return document ? documentToAartiSession(document) : null;
    } catch (error) {
      console.error('Error fetching aarti session by slug:', error);
      throw new Error('Failed to fetch aarti session');
    }
  }

  // Create new aarti session
  static async createAartiSession(session: Omit<AartiSession, 'id' | 'createdAt' | 'updatedAt'>): Promise<AartiSession> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      // Check if slug already exists
      const existingSession = await collection.findOne({ slug: session.slug });
      if (existingSession) {
        throw new Error('Aarti session with this slug already exists');
      }

      const document = aartiSessionToDocument(session);
      const result = await collection.insertOne(document);

      const newSession = await collection.findOne({ _id: result.insertedId });
      if (!newSession) {
        throw new Error('Failed to retrieve created aarti session');
      }

      return documentToAartiSession(newSession);
    } catch (error) {
      console.error('Error creating aarti session:', error);
      throw error;
    }
  }

  // Update aarti session
  static async updateAartiSession(id: string, updates: Partial<AartiSession>): Promise<AartiSession | null> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      // If updating slug, check for conflicts
      if (updates.slug) {
        const existingSession = await collection.findOne({
          slug: updates.slug,
          _id: { $ne: new ObjectId(id) }
        });
        if (existingSession) {
          throw new Error('Aarti session with this slug already exists');
        }
      }

      // Create update document
      const updateDoc: Partial<AartiSessionDocument> = {
        updatedAt: new Date()
      };

      // Only include fields that should be updated
      if (updates.title) updateDoc.title = updates.title;
      if (updates.slug) updateDoc.slug = updates.slug;
      if (updates.description) updateDoc.description = updates.description;
      if (updates.audioFile) updateDoc.audioFile = updates.audioFile;
      if (updates.images) updateDoc.images = updates.images;
      if (updates.duration) updateDoc.duration = updates.duration;
      if (updates.lyrics) updateDoc.lyrics = updates.lyrics;
      if (updates.isActive !== undefined) updateDoc.isActive = updates.isActive;

      const result = await collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateDoc },
        { returnDocument: 'after' }
      );

      return result ? documentToAartiSession(result) : null;
    } catch (error) {
      console.error('Error updating aarti session:', error);
      throw error;
    }
  }

  // Delete aarti session (soft delete)
  static async deleteAartiSession(id: string): Promise<boolean> {
    try {
      const db = await getDatabase();
      const collection = db.collection<AartiSessionDocument>(AARTI_SESSIONS_COLLECTION);

      const result = await collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: { isActive: false, updatedAt: new Date() } },
        { returnDocument: 'after' }
      );

      return result !== null;
    } catch (error) {
      console.error('Error deleting aarti session:', error);
      throw error;
    }
  }


}

export class UserService {
  // Create or Update OTP
  static async createOtp(mobile: string, otp: string): Promise<void> {
    const db = await getDatabase();
    const collection = db.collection<OtpSessionDocument>(OTPS_COLLECTION);

    // Expires in 5 minutes
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await collection.updateOne(
      { mobile },
      { $set: { otp, expiresAt } },
      { upsert: true }
    );
  }

  // Verify OTP
  static async verifyOtp(mobile: string, otp: string): Promise<boolean> {
    const db = await getDatabase();
    const collection = db.collection<OtpSessionDocument>(OTPS_COLLECTION);

    const session = await collection.findOne({ mobile });

    if (!session) return false;

    if (session.otp !== otp) return false;

    if (new Date() > session.expiresAt) return false;

    // Delete OTP after successful verification
    await collection.deleteOne({ mobile });

    return true;
  }

  // Find User by Mobile
  static async findUserByMobile(mobile: string): Promise<User | null> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    const user = await collection.findOne({ mobile });
    return user ? documentToUser(user) : null;
  }

  // Find User by ID
  static async getUserById(id: string): Promise<User | null> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    try {
      const user = await collection.findOne({ _id: new ObjectId(id) });
      return user ? documentToUser(user) : null;
    } catch (error) {
      return null;
    }
  }

  // Create User
  static async createUser(name: string, mobile: string): Promise<User> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    const now = new Date();
    const newUser: UserDocument = {
      name,
      mobile,
      role: 'user',
      favorites: [],
      createdAt: now,
      updatedAt: now
    };

    const result = await collection.insertOne(newUser);

    return {
      id: result.insertedId.toString(),
      name,
      mobile,
      role: 'user',
      favorites: [],
      createdAt: now.toISOString(),
      updatedAt: now.toISOString()
    };
  }

  // Toggle Favorite
  static async toggleFavorite(userId: string, contentId: string): Promise<string[]> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    const user = await collection.findOne({ _id: new ObjectId(userId) });
    if (!user) throw new Error('User not found');

    const favorites = user.favorites || [];
    const index = favorites.indexOf(contentId);

    let newFavorites;
    if (index > -1) {
      newFavorites = favorites.filter(id => id !== contentId);
    } else {
      newFavorites = [...favorites, contentId];
    }

    await collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          favorites: newFavorites,
          updatedAt: new Date()
        }
      }
    );

    return newFavorites;
  }

  // Toggle Interaction (Like/Dislike)
  static async toggleInteraction(userId: string, contentId: string, action: 'like' | 'dislike'): Promise<User> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    const user = await collection.findOne({ _id: new ObjectId(userId) });
    if (!user) throw new Error('User not found');

    let likedContent = user.likedContent || [];
    let dislikedContent = user.dislikedContent || [];

    // Remove from opposite list if present
    if (action === 'like') {
      if (dislikedContent.includes(contentId)) {
        dislikedContent = dislikedContent.filter(id => id !== contentId);
      }

      if (likedContent.includes(contentId)) {
        likedContent = likedContent.filter(id => id !== contentId); // Toggle off
      } else {
        likedContent = [...likedContent, contentId]; // Toggle on
      }
    } else if (action === 'dislike') {
      if (likedContent.includes(contentId)) {
        likedContent = likedContent.filter(id => id !== contentId);
      }

      if (dislikedContent.includes(contentId)) {
        dislikedContent = dislikedContent.filter(id => id !== contentId); // Toggle off
      } else {
        dislikedContent = [...dislikedContent, contentId]; // Toggle on
      }
    }

    await collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          likedContent,
          dislikedContent,
          updatedAt: new Date()
        }
      }
    );

    return {
      ...documentToUser(user),
      likedContent,
      dislikedContent
    };
  }

  // Get All Users (Admin)
  static async getAllUsers(): Promise<User[]> {
    const db = await getDatabase();
    const collection = db.collection<UserDocument>(USERS_COLLECTION);

    const users = await collection.find().sort({ createdAt: -1 }).toArray();
    return users.map(documentToUser);
  }
}

// Export the class directly for static method access
export const dbService = DevotionalContentService;