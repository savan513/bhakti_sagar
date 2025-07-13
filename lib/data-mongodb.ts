import { DevotionalContent } from './data';
import { DevotionalContentService } from './db-service';

// MongoDB-based data functions for public pages
export async function getAllContent(): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getAllContent();
  } catch (error) {
    console.error('Error fetching all content:', error);
    // Fallback to empty array on error
    return [];
  }
}

export async function getContentBySlug(slug: string): Promise<DevotionalContent | null> {
  try {
    return await DevotionalContentService.getContentBySlug(slug);
  } catch (error) {
    console.error('Error fetching content by slug:', error);
    return null;
  }
}

export async function getContentByCategory(categoryId: DevotionalContent['categoryId']): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getContentByCategory(categoryId);
  } catch (error) {
    console.error('Error fetching content by category:', error);
    return [];
  }
}

export async function getRecentContent(limit: number = 5): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.getRecentContent(limit);
  } catch (error) {
    console.error('Error fetching recent content:', error);
    return [];
  }
}

export async function searchContent(query: string): Promise<DevotionalContent[]> {
  try {
    return await DevotionalContentService.searchContent(query);
  } catch (error) {
    console.error('Error searching content:', error);
    return [];
  }
}

// Re-export the interface and mock data for compatibility
export type { DevotionalContent } from './data';
export { mockContent } from './data'; 