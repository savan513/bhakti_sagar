'use client';

import { useState, useEffect } from 'react';
import AdminGuard from '@/components/AdminGuard';
import AdminLayout from '@/components/AdminLayout';
import CategoryIconUploader from '@/components/CategoryIconUploader';
import CategoryIcon from '@/components/CategoryIcon';
import { Category } from '@/lib/db-service';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  X,
  AlertTriangle,
  Palette,
  Tag
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function CategoriesManagement() {
  const { t } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    category: Category | null;
  }>({ isOpen: false, category: null });

  const [formData, setFormData] = useState({
    name: '',
    label: '',
    description: '',
    icon: '📄',
    iconPublicId: undefined as string | undefined,
    color: 'blue'
  });

  const colorOptions = [
    { value: 'blue', label: t.colorBlue, class: 'bg-blue-500' },
    { value: 'orange', label: t.colorOrange, class: 'bg-orange-500' },
    { value: 'red', label: t.colorRed, class: 'bg-red-500' },
    { value: 'purple', label: t.colorPurple, class: 'bg-purple-500' },
    { value: 'green', label: t.colorGreen, class: 'bg-green-500' },
    { value: 'yellow', label: t.colorYellow, class: 'bg-yellow-500' },
    { value: 'pink', label: t.colorPink, class: 'bg-pink-500' },
    { value: 'indigo', label: t.colorIndigo, class: 'bg-indigo-500' }
  ];

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/categories');
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        label: category.label,
        description: category.description,
        icon: category.icon,
        iconPublicId: category.iconPublicId,
        color: category.color
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        label: '',
        description: '',
        icon: '📄',
        iconPublicId: undefined,
        color: 'blue'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({
      name: '',
      label: '',
      description: '',
      icon: '📄',
      iconPublicId: undefined,
      color: 'blue'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const url = editingCategory 
        ? `/api/categories/${editingCategory.id}`
        : '/api/categories';
      
      const method = editingCategory ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        await loadCategories();
        handleCloseModal();
      } else {
        alert(result.error || t.errorSavingCategory);
      }
    } catch (error) {
      alert(t.errorSavingCategory);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = (category: Category) => {
    setDeleteModal({ isOpen: true, category });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.category) return;

    try {
      const response = await fetch(`/api/categories/${deleteModal.category.id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      
      if (result.success) {
        await loadCategories();
        setDeleteModal({ isOpen: false, category: null });
      } else {
        alert(result.error || t.errorDeletingCategory);
      }
    } catch (error) {
      alert(t.errorDeletingCategory);
    }
  };

  if (isLoading) {
    return (
      <AdminGuard>
        <AdminLayout>
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">{t.loading}</p>
            </div>
          </div>
        </AdminLayout>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 font-hindi">
                {t.categoryManagement}
              </h1>
              <p className="text-gray-600">
                {t.categoryManagementDescription}
              </p>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>{t.addCategory}</span>
            </button>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full bg-${category.color}-100 flex items-center justify-center overflow-hidden`}>
                      <CategoryIcon icon={category.icon} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{category.label}</h3>
                      <p className="text-sm text-gray-500">{category.name}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleOpenModal(category)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(category)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{category.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className={`w-4 h-4 rounded-full bg-${category.color}-500`}></div>
                  <span className="text-xs text-gray-500 uppercase font-medium">
                    {category.color}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <div className="text-center py-12">
              <Tag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">{t.noCategoriesFound}</h3>
              <p className="text-gray-600 mb-6">{t.addFirstCategory}</p>
              <button
                onClick={() => handleOpenModal()}
                className="btn-primary"
              >
                {t.addCategory}
              </button>
            </div>
          )}
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b">
                <h3 className="text-lg font-semibold">
                  {editingCategory ? t.editCategory : t.addCategory}
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.categoryName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="bhajans"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.categoryLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.label}
                    onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="भजन"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.categoryDescription}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="भक्ति भजनों का संग्रह"
                  />
                </div>

                <CategoryIconUploader
                  currentIcon={formData.icon}
                  hideLabel={false}
                  onIconChange={(icon, iconPublicId) => 
                    setFormData(prev => ({ 
                      ...prev, 
                      icon: icon || '📄', 
                      iconPublicId: iconPublicId || undefined 
                    }))
                  }
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.categoryColor} *
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                        className={`p-3 rounded-md border-2 transition-all ${
                          formData.color === color.value
                            ? 'border-primary-500 ring-2 ring-primary-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full ${color.class} mx-auto mb-1`}></div>
                        <span className="text-xs text-gray-600">{color.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="btn-secondary"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>{t.loading}</span>
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        <span>{t.save}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteModal.isOpen && deleteModal.category && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">
                      {t.confirmDelete}
                    </h3>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-500">
                    {t.deleteCategoryWarning.replace('{category}', deleteModal.category.label)}
                  </p>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setDeleteModal({ isOpen: false, category: null })}
                    className="btn-secondary"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleDeleteConfirm}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AdminLayout>
    </AdminGuard>
  );
} 