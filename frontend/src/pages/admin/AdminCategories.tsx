import { useEffect, useState } from "react";
import API from "../../api/api";

const AdminCategories = () => {
  const [categories, setCategories] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    image: "",
    description: "",
  });

  const [editingId, setEditingId] = useState("");

  const fetchCategories = async () => {
    const res = await API.get("/categories");
    setCategories(res.data.categories);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setEditingId("");
    setForm({
      name: "",
      slug: "",
      image: "",
      description: "",
    });
  };

  const submitCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      await API.put(`/categories/${editingId}`, form);
    } else {
      await API.post("/categories", form);
    }

    resetForm();
    fetchCategories();
  };

  const editCategory = (category: any) => {
    setEditingId(category._id);

    setForm({
      name: category.name,
      slug: category.slug,
      image: category.image || "",
      description: category.description || "",
    });
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("Delete category?")) return;

    await API.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div>
      <h1 className="text-4xl font-serif text-red-950 mb-8">
        Manage Categories
      </h1>

      <form
        onSubmit={submitCategory}
        className="bg-white rounded-2xl p-6 shadow mb-10 space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Category Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl"
          required
        />

        <input
          type="text"
          name="slug"
          placeholder="Slug (silk-sarees)"
          value={form.slug}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl"
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Category Image URL"
          value={form.image}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl"
          rows={4}
        />

        <div className="flex gap-3">
          <button className="bg-red-900 text-white px-6 py-3 rounded-xl">
            {editingId ? "Update Category" : "Add Category"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border px-6 py-3 rounded-xl"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid md:grid-cols-3 gap-5">
        {categories.map((category) => (
          <div
            key={category._id}
            className="bg-white rounded-2xl shadow overflow-hidden"
          >
            <img
              src={
                category.image ||
                "https://placehold.co/400x300?text=Category"
              }
              alt={category.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-lg">{category.name}</h3>

              <p className="text-sm text-gray-500">
                {category.slug}
              </p>

              <p className="mt-2 text-sm">
                {category.description}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => editCategory(category)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteCategory(category._id)}
                  className="bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCategories;