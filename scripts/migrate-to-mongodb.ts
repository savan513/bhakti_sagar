import dotenv from 'dotenv';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

import { DevotionalContentService } from '../lib/db-service';
import { mockContent } from '../lib/data';
import { connectToDatabase } from '../lib/mongodb';

async function migrateToMongoDB() {
  console.log('🚀 Starting MongoDB migration...');
  
  try {
    // Test MongoDB connection
    const isConnected = await connectToDatabase();
    if (!isConnected) {
      throw new Error('Failed to connect to MongoDB');
    }
    
    console.log('📦 Initializing database with sample data...');
    
    // Initialize database with sample data
    await DevotionalContentService.initializeDatabase(mockContent);
    
    console.log('📊 Getting content statistics...');
    const stats = await DevotionalContentService.getContentStats();
    
    console.log('✅ Migration completed successfully!');
    console.log('📈 Content Statistics:');
    console.log(`   Total: ${stats.total}`);
    console.log(`   भजन (Bhajan): ${stats.categoryStats.bhajan || 0}`);
    console.log(`   आरती (Aarti): ${stats.categoryStats.aarti || 0}`);
    console.log(`   मंत्र (Mantra): ${stats.categoryStats.mantra || 0}`);
    console.log(`   श्लोक (Shloka): ${stats.categoryStats.shloka || 0}`);
    console.log(`   कीर्तन (Kirtan): ${stats.categoryStats.kirtan || 0}`);
    
    // Test a few operations
    console.log('\n🧪 Testing database operations...');
    
    // Test fetching recent content
    const recentContent = await DevotionalContentService.getRecentContent(3);
    console.log(`✅ Fetched ${recentContent.length} recent content items`);
    
    // Test fetching by category
    const bhajans = await DevotionalContentService.getContentByCategory('bhajan');
    console.log(`✅ Fetched ${bhajans.length} bhajans`);
    
    // Test fetching by slug
    if (recentContent.length > 0) {
      const content = await DevotionalContentService.getContentBySlug(recentContent[0].slug);
      console.log(`✅ Fetched content by slug: ${content?.title}`);
    }
    
    console.log('\n🎉 All tests passed! MongoDB is ready to use.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run migration if this script is executed directly
if (require.main === module) {
  migrateToMongoDB();
}

export default migrateToMongoDB; 