import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { X, Upload, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

function EditMotorcycleModal({ motorcycle, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  
  // Initialize with existing images as objects with isNew: false
  const existingImgs = motorcycle.images || (motorcycle.image_url ? [motorcycle.image_url] : []);
  const [imagePreviews, setImagePreviews] = useState(
    existingImgs.map(url => ({ url, isNew: false }))
  );
  const [existingImages, setExistingImages] = useState(existingImgs);
  
  const [formData, setFormData] = useState({
    brand: motorcycle.brand || '',
    model: motorcycle.model || '',
    year: motorcycle.year || new Date().getFullYear(),
    motor_type: motorcycle.motor_type || '',
    description: motorcycle.description || '',
    price: motorcycle.price || '',
    down_payment: motorcycle.down_payment || '',
    monthly_installment: motorcycle.monthly_installment || '',
  });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    const totalImages = existingImages.length + imageFiles.length + files.length;
    if (totalImages > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }

    const validFiles = [];
    const previews = [];

    files.forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large. Max 5MB per image`);
        return;
      }
      validFiles.push(file);
      previews.push({ url: URL.createObjectURL(file), isNew: true });
    });

    setImageFiles(prev => [...prev, ...validFiles]);
    setImagePreviews(prev => [...prev, ...previews]);
  };

  const removeImage = (index) => {
    const image = imagePreviews[index];
    
    if (image.isNew) {
      // Remove from new uploads - find the correct index in imageFiles
      const newFileIndex = imagePreviews.slice(0, index).filter(img => img.isNew).length;
      setImageFiles(prev => prev.filter((_, i) => i !== newFileIndex));
    } else {
      // Remove from existing images - find the URL and remove it
      setExistingImages(prev => prev.filter(url => url !== image.url));
    }
    
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadNewImages = async () => {
    if (imageFiles.length === 0) return [];

    setUploading(true);
    const uploadedUrls = [];

    for (const file of imageFiles) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('motorcycles')
        .upload(fileName, file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        continue;
      }

      const { data } = supabase.storage.from('motorcycles').getPublicUrl(fileName);
      uploadedUrls.push(data.publicUrl);
    }

    setUploading(false);
    return uploadedUrls;
  };

  const deleteOldImages = async (imagesToDelete) => {
    for (const imageUrl of imagesToDelete) {
      try {
        const urlParts = imageUrl.split('/');
        const fileName = urlParts[urlParts.length - 1];

        await supabase.storage.from('motorcycles').remove([fileName]);
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.brand || !formData.model || !formData.year || !formData.motor_type || !formData.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    // Upload new images
    const newImageUrls = await uploadNewImages();

    // Combine existing and new images
    const allImages = [...existingImages, ...newImageUrls];

    // Delete removed images
    const originalImages = motorcycle.images || [motorcycle.image_url] || [];
    const imagesToDelete = originalImages.filter(img => !existingImages.includes(img));
    if (imagesToDelete.length > 0) {
      await deleteOldImages(imagesToDelete);
    }

    const { error } = await supabase
      .from('motorcycles')
      .update({
        brand: formData.brand,
        model: formData.model,
        year: parseInt(formData.year),
        motor_type: formData.motor_type,
        description: formData.description,
        price: parseFloat(formData.price),
        down_payment: parseFloat(formData.down_payment) || 0,
        monthly_installment: parseFloat(formData.monthly_installment) || 0,
        image_url: allImages[0] || null, // First image as primary
        images: allImages, // All images in array
        updated_at: new Date().toISOString(),
      })
      .eq('id', motorcycle.id);

    setLoading(false);

    if (error) {
      toast.error('Failed to update motorcycle');
      console.error(error);
    } else {
      toast.success('Motorcycle updated successfully');
      onSuccess();
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Edit Motorcycle</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Motorcycle Images (Max 5)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              {imagePreviews.length > 0 ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={preview.url}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 opacity-0 group-hover:opacity-100 transition"
                        >
                          <X size={16} />
                        </button>
                        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                          {index === 0 ? 'Primary' : `Image ${index + 1}`}
                        </div>
                        {preview.isNew && (
                          <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                            New
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {imagePreviews.length < 5 && (
                    <label className="flex flex-col items-center cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 transition">
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">Add more images ({imagePreviews.length}/5)</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              ) : (
                <label className="flex flex-col items-center cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Click to upload images (up to 5)</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Upload up to 5 different angles/views. Max 5MB per image.
            </p>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. Honda"
              required
            />
          </div>

          {/* Model */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Model Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. PCX 160"
              required
            />
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear() + 1}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. 2024"
              required
            />
          </div>

          {/* Motor Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Motor Type <span className="text-red-500">*</span>
            </label>
            <select
              name="motor_type"
              value={formData.motor_type}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            >
              <option value="">Select type</option>
              <option value="Matic">Matic</option>
              <option value="Sport">Sport</option>
              <option value="Bebek">Bebek</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter motorcycle description..."
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (IDR) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. 30000000"
              required
            />
            {formData.price && (
              <p className="text-sm text-gray-500 mt-1">
                Preview: {formatPrice(formData.price)}
              </p>
            )}
          </div>

          {/* Down Payment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Down Payment (DP) - IDR
            </label>
            <input
              type="number"
              name="down_payment"
              value={formData.down_payment}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. 5000000"
            />
            {formData.down_payment && (
              <p className="text-sm text-gray-500 mt-1">
                Preview: {formatPrice(formData.down_payment)}
              </p>
            )}
          </div>

          {/* Monthly Installment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Installment (IDR)
            </label>
            <input
              type="number"
              name="monthly_installment"
              value={formData.monthly_installment}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. 1500000"
            />
            {formData.monthly_installment && (
              <p className="text-sm text-gray-500 mt-1">
                Preview: {formatPrice(formData.monthly_installment)}
              </p>
            )}
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading || uploading}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading || uploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {uploading ? 'Uploading...' : 'Updating...'}
                </>
              ) : (
                'Update Motorcycle'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditMotorcycleModal;
