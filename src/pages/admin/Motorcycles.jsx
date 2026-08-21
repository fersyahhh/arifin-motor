import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Plus, Edit, Trash2, Loader2, Bike } from 'lucide-react';
import toast from 'react-hot-toast';
import AddMotorcycleModal from '../../components/admin/AddMotorcycleModal';
import EditMotorcycleModal from '../../components/admin/EditMotorcycleModal';
import DeleteConfirmationModal from '../../components/admin/DeleteConfirmationModal';

function Motorcycles() {
  const [motorcycles, setMotorcycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMotorcycle, setSelectedMotorcycle] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchMotorcycles();
  }, []);

  const fetchMotorcycles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('motorcycles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to fetch motorcycles');
      console.error(error);
    } else {
      setMotorcycles(data || []);
    }
    setLoading(false);
  };

  const handleEdit = (motorcycle) => {
    setSelectedMotorcycle(motorcycle);
    setShowEditModal(true);
  };

  const handleDeleteClick = (motorcycle) => {
    setSelectedMotorcycle(motorcycle);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedMotorcycle) return;

    setDeleting(true);

    // Delete image from storage if exists
    if (selectedMotorcycle.image_url) {
      try {
        const urlParts = selectedMotorcycle.image_url.split('/');
        const fileName = urlParts[urlParts.length - 1];

        const { error: storageError } = await supabase.storage
          .from('motorcycles')
          .remove([fileName]);

        if (storageError) {
          console.error('Error deleting image:', storageError);
        }
      } catch (error) {
        console.error('Error in image deletion:', error);
      }
    }

    // Delete motorcycle from database
    const { error } = await supabase
      .from('motorcycles')
      .delete()
      .eq('id', selectedMotorcycle.id);

    setDeleting(false);

    if (error) {
      toast.error('Failed to delete motorcycle');
      console.error(error);
    } else {
      toast.success('Motorcycle deleted successfully');
      setShowDeleteModal(false);
      setSelectedMotorcycle(null);
      fetchMotorcycles();
    }
  };

  const handleAddSuccess = () => {
    setShowAddModal(false);
    fetchMotorcycles();
  };

  const handleEditSuccess = () => {
    setShowEditModal(false);
    setSelectedMotorcycle(null);
    fetchMotorcycles();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Motorcycles</h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1">Manage your motorcycle inventory</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 sm:py-2 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base w-full sm:w-auto"
        >
          <Plus size={20} />
          Add Motorcycle
        </button>
      </div>

      {motorcycles.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <Bike className="w-10 h-10 text-blue-600" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No motorcycles available yet
          </h3>
          <p className="text-gray-600 mb-6">
            Motorcycle inventory is currently empty. Start by adding your first motorcycle.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            <Plus size={20} />
            Add New Motorcycle
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {motorcycles.map((motorcycle) => (
            <div key={motorcycle.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="aspect-video bg-gray-200 relative">
                {motorcycle.image_url ? (
                  <img
                    src={motorcycle.image_url}
                    alt={`${motorcycle.brand} ${motorcycle.model}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    <Bike size={48} />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  {motorcycle.brand} {motorcycle.model}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {motorcycle.year} • {motorcycle.motor_type}
                </p>
                {motorcycle.description && (
                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                    {motorcycle.description}
                  </p>
                )}
                <div className="space-y-1 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-gray-900">
                      {formatPrice(motorcycle.price)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">DP:</span>
                    <span className="font-semibold text-gray-900">
                      {formatPrice(motorcycle.down_payment)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly:</span>
                    <span className="font-semibold text-gray-900">
                      {formatPrice(motorcycle.monthly_installment)}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(motorcycle)}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Edit size={18} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(motorcycle)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <AddMotorcycleModal
          onClose={() => setShowAddModal(false)}
          onSuccess={handleAddSuccess}
        />
      )}

      {showEditModal && selectedMotorcycle && (
        <EditMotorcycleModal
          motorcycle={selectedMotorcycle}
          onClose={() => {
            setShowEditModal(false);
            setSelectedMotorcycle(null);
          }}
          onSuccess={handleEditSuccess}
        />
      )}

      {showDeleteModal && selectedMotorcycle && (
        <DeleteConfirmationModal
          motorcycle={selectedMotorcycle}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedMotorcycle(null);
          }}
          onConfirm={handleDeleteConfirm}
          loading={deleting}
        />
      )}
    </div>
  );
}

export default Motorcycles;
