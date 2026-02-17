import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Bike, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [totalMotorcycles, setTotalMotorcycles] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { data, error } = await supabase
      .from('motorcycles')
      .select('id', { count: 'exact' });

    if (!error && data) {
      setTotalMotorcycles(data.length);
    }
    setLoading(false);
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
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2">Welcome back! Here's your dealership overview.</p>
      </div>

      {/* Stats Card */}
      <div className="bg-white rounded-lg shadow p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs sm:text-sm font-medium text-gray-600 mb-1">Total Motorcycles</p>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">{totalMotorcycles}</h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">Motorcycles in inventory</p>
          </div>
          <div className="p-3 sm:p-4 bg-blue-100 rounded-full">
            <Bike className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-4 sm:p-6">
          <Link
            to="/admin/motorcycles"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
          >
            <Bike className="w-4 h-4 sm:w-5 sm:h-5" />
            Manage Motorcycles
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
