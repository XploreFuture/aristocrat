import { useEffect, useState } from "react";
import API from "../../api/api";

const AdminSarees = () => {
  const [sarees, setSarees] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState("");

  const [form, setForm] = useState({
    name: "",
    slug: "",
    category: "",
    price: "",
    discountPrice: "",
    stock: "",
    fabric: "",
    color: "",
    description: "",
    images: "",
    isFeatured: false,
  });

  const fetchSarees = async () => {
    const res = await API.get("/sarees");
    setSarees(res.data.sarees);
  };

  const fetchCategories = async () => {
    const res = await API.get("/categories");
    setCategories(res.data.categories);
  };

  useEffect(() => {
    fetchSarees();
    fetchCategories();
  }, []);

  const resetForm = () => {
    setEditingId("");
    setForm({
      name: "",
      slug: "",
      category: "",
      price: "",
      discountPrice: "",
      stock: "",
      fabric: "",
      color: "",
      description: "",
      images: "",
      isFeatured: false,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement;

    setForm({
      ...form,
      [target.name]:
        target.type === "checkbox" ? target.checked : target.value,
    });
  };

  const submitSaree = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
      stock: Number(form.stock),
      images: form.images.split(",").map((img) => img.trim()),
    };

    if (editingId) {
      await API.put(`/sarees/${editingId}`, payload);
    } else {
      await API.post("/sarees", payload);
    }

    resetForm();
    fetchSarees();
  };

  const editSaree = (saree: any) => {
    setEditingId(saree._id);

    setForm({
      name: saree.name || "",
      slug: saree.slug || "",
      category: saree.category?._id || saree.category || "",
      price: saree.price || "",
      discountPrice: saree.discountPrice || "",
      stock: saree.stock || "",
      fabric: saree.fabric || "",
      color: saree.color || "",
      description: saree.description || "",
      images: saree.images?.join(", ") || "",
      isFeatured: saree.isFeatured || false,
    });
  };

  const deleteSaree = async (id: string) => {
    if (!confirm("Delete this saree?")) return;

    await API.delete(`/sarees/${id}`);
    fetchSarees();
  };

  return (
    <div>
      <h1 className="text-4xl font-serif text-red-950 mb-8">
        Manage Sarees
      </h1>

      <form
        onSubmit={submitSaree}
        className="bg-white rounded-2xl p-6 shadow mb-10 grid md:grid-cols-2 gap-4"
      >
        <input name="name" value={form.name} onChange={handleChange} placeholder="Saree Name" className="border p-3 rounded-xl" required />

        <input name="slug" value={form.slug} onChange={handleChange} placeholder="Slug" className="border p-3 rounded-xl" required />

        <select name="category" value={form.category} onChange={handleChange} className="border p-3 rounded-xl">
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>

        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" className="border p-3 rounded-xl" required />

        <input name="discountPrice" value={form.discountPrice} onChange={handleChange} placeholder="Discount Price" className="border p-3 rounded-xl" />

        <input name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" className="border p-3 rounded-xl" required />

        <input name="fabric" value={form.fabric} onChange={handleChange} placeholder="Fabric" className="border p-3 rounded-xl" />

        <input name="color" value={form.color} onChange={handleChange} placeholder="Color" className="border p-3 rounded-xl" />

        <input name="images" value={form.images} onChange={handleChange} placeholder="Image URLs separated by comma" className="border p-3 rounded-xl md:col-span-2" />

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-3 rounded-xl md:col-span-2" />

        <label className="flex items-center gap-2">
          <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
          Featured Saree
        </label>

        <div className="md:col-span-2 flex gap-3">
          <button className="bg-red-900 text-white px-6 py-3 rounded-xl">
            {editingId ? "Update Saree" : "Add Saree"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm} className="border px-6 py-3 rounded-xl">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-red-950 text-white">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Stock</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {sarees.map((saree) => (
              <tr key={saree._id} className="border-b">
                <td className="p-3">
                  <img src={saree.images?.[0]} className="w-16 h-20 object-cover rounded-lg" />
                </td>
                <td className="p-3">{saree.name}</td>
                <td className="p-3">₹{saree.discountPrice || saree.price}</td>
                <td className="p-3">{saree.stock}</td>
                <td className="p-3">{saree.category?.name}</td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => editSaree(saree)} className="bg-yellow-500 text-white px-3 py-1 rounded">
                    Edit
                  </button>
                  <button onClick={() => deleteSaree(saree._id)} className="bg-red-700 text-white px-3 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSarees;