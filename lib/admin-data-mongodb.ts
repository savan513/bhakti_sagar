import { DevotionalContent } from './data';
import { DevotionalContentService } from './db-service';

// Validation error interface
export interface ValidationError {
  field: string;
  message: string;
}

// MongoDB-based admin operations (replacing localStorage)
export async function getAllAdminContent(): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getAllContent();
  } catch (error) {
    console.error('Error fetching admin content:', error);
    return [];
  }
}

export async function getAdminContentBySlug(slug: string): Promise<DevotionalContent | undefined> {
  try {
    const content = await DevotionalContentService.getContentBySlug(slug);
    return content || undefined;
  } catch (error) {
    console.error('Error fetching content by slug:', error);
    return undefined;
  }
}

export async function createAdminContent(content: Omit<DevotionalContent, 'id'>): Promise<DevotionalContent> {
  try {
    return await DevotionalContentService.createContent(content);
  } catch (error) {
    console.error('Error creating content:', error);
    throw error;
  }
}

export async function updateAdminContent(slug: string, updatedContent: Partial<DevotionalContent>): Promise<DevotionalContent | null> {
  try {
    return await DevotionalContentService.updateContent(slug, updatedContent);
  } catch (error) {
    console.error('Error updating content:', error);
    throw error;
  }
}

export async function deleteAdminContent(slug: string): Promise<boolean> {
  try {
    return await DevotionalContentService.deleteContent(slug);
  } catch (error) {
    console.error('Error deleting content:', error);
    return false;
  }
}

// Check if slug is unique (excluding current content being edited)
export async function isSlugUnique(slug: string, currentSlug?: string): Promise<boolean> {
  try {
    const existingContent = await DevotionalContentService.getContentBySlug(slug);
    
    if (!existingContent) {
      return true; // Slug is unique
    }
    
    // If we're editing existing content, allow the same slug for the current content
    if (currentSlug && existingContent.slug === currentSlug) {
      return true;
    }
    
    return false; // Slug already exists
  } catch (error) {
    console.error('Error checking slug uniqueness:', error);
    return false;
  }
}

// Validation function (updated to use async slug check)
export async function validateContentData(data: Partial<DevotionalContent>, isEdit = false, currentSlug?: string): Promise<ValidationError[]> {
  const errors: ValidationError[] = [];
  
  if (!data.title?.trim()) {
    errors.push({ field: 'title', message: 'शीर्षक आवश्यक है' });
  }
  
  if (!data.slug?.trim()) {
    errors.push({ field: 'slug', message: 'स्लग आवश्यक है' });
  } else if (!/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push({ field: 'slug', message: 'स्लग में केवल छोटे अक्षर, संख्या और हाइफन हो सकते हैं' });
  } else {
    // Check slug uniqueness asynchronously
    const isUnique = await isSlugUnique(data.slug, currentSlug);
    if (!isUnique) {
      errors.push({ field: 'slug', message: 'यह स्लग पहले से मौजूद है' });
    }
  }
  
  if (!data.description?.trim()) {
    errors.push({ field: 'description', message: 'विवरण आवश्यक है' });
  }
  
  if (!data.categoryId) {
    errors.push({ field: 'categoryId', message: 'श्रेणी चुनना आवश्यक है' });
  }
  
  if (!data.publishedAt) {
    errors.push({ field: 'publishedAt', message: 'प्रकाशन दिनांक आवश्यक है' });
  }
  
  if (!data.content?.trim()) {
    errors.push({ field: 'content', message: 'सामग्री आवश्यक है' });
  }
  
  return errors;
}

// Get latest content for public pages
export async function getLatestAdminContent(limit: number = 10): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getRecentContent(limit);
  } catch (error) {
    console.error('Error fetching latest content:', error);
    return [];
  }
}

// Get content by category
export async function getAdminContentByCategory(categoryId: DevotionalContent['categoryId']): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getContentByCategory(categoryId);
  } catch (error) {
    console.error('Error fetching content by category:', error);
    return [];
  }
}

// Search content
export async function searchAdminContent(query: string): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.searchContent(query);
  } catch (error) {
    console.error('Error searching content:', error);
    return [];
  }
}

// Get content statistics
export async function getAdminContentStats() {
  try {
    return await DevotionalContentService.getContentStats();
  } catch (error) {
    console.error('Error fetching content stats:', error);
    return {
      total: 0,
      bhajan: 0,
      aarti: 0,
      mantra: 0,
      shloka: 0,
      kirtan: 0
    };
  }
} 