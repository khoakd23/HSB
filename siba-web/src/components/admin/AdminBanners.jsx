import React, { useState, useEffect } from "react";
import API_BASE_URL from "../../api";

const AdminBanners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    link: "",
    order: 0,
    displayOnHome: true,
  });

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/banner`);
      if (!response.ok) {
        const text = await response.text();
        console.error("Banner list fetch failed", response.status, text);
        setBanners([]);
        return;
      }
      const data = await response.json();
      setBanners(data);
    } catch (error) {
      console.error("Error fetching banners:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingBanner
        ? `${API_BASE_URL}/api/banner/${editingBanner._id}`
        : `${API_BASE_URL}/api/banner`;
      const method = editingBanner ? "PUT" : "POST";

      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("link", formData.link);
      formDataToSend.append("order", formData.order);
      formDataToSend.append("displayOnHome", formData.displayOnHome);

      if (formData.imageFile) {
        formDataToSend.append("imageFile", formData.imageFile);
      } else if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await fetch(url, {
        method,
        body: formDataToSend,
      });

      if (response.ok) {
        fetchBanners();
        setShowForm(false);
        setEditingBanner(null);
        setFormData({
          title: "",
          image: "",
          link: "",
          order: 0,
          displayOnHome: true,
        });
      }
    } catch (error) {
      console.error("Error saving banner:", error);
    }
  };

  const handleEdit = (banner) => {
    setEditingBanner(banner);
    setFormData({
      title: banner.title,
      image: banner.image,
      link: banner.link,
      order: banner.order,
      displayOnHome: banner.displayOnHome,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this banner?")) {
      try {
        await fetch(`${API_BASE_URL}/api/banner/${id}`, {
          method: "DELETE",
        });
        fetchBanners();
      } catch (error) {
        console.error("Error deleting banner:", error);
      }
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingBanner(null);
    setFormData({
      title: "",
      image: "",
      link: "",
      order: 0,
      displayOnHome: true,
    });
  };

  if (loading) {
    return <div className="p-6">Loading banners...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Banner Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add New Banner
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-semibold mb-4">
            {editingBanner ? "Edit Banner" : "Add New Banner"}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      order: parseInt(e.target.value),
                    })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Upload Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      imageFile: e.target.files[0],
                      image: "",
                    })
                  }
                  className="w-full p-2 border rounded"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Or enter Image URL below
                </p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Image URL (optional if uploading file)
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.displayOnHome}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        displayOnHome: e.target.checked,
                      })
                    }
                    className="mr-2"
                  />
                  Display on Home Page
                </label>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Link (optional)
                </label>
                <input
                  type="url"
                  value={formData.link}
                  onChange={(e) =>
                    setFormData({ ...formData, link: e.target.value })
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                type="submit"
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                {editingBanner ? "Update" : "Create"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {banners.map((banner) => (
          <div key={banner._id} className="bg-white p-4 rounded-lg shadow-md">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-32 object-cover rounded mb-2"
            />
            <h3 className="font-semibold">{banner.title}</h3>
            <p className="text-sm text-gray-600">Order: {banner.order}</p>
            {banner.link && (
              <p className="text-sm text-blue-600 truncate">{banner.link}</p>
            )}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(banner)}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(banner._id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {banners.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No banners found. Create your first banner!
        </div>
      )}
    </div>
  );
};

export default AdminBanners;
