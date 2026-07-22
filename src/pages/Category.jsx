import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../services/categoryService";

import "./Category.css";

function Category() {

    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [image, setImage] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const response = await getCategories();
            setCategories(response.data);
        } catch (error) {
            console.error(error);
            alert("Unable to load categories.");
        }
    };

    const saveCategory = async () => {

        if (name.trim() === "") {
            alert("Please enter category name");
            return;
        }

        const category = {
            name,
            image
        };

        try {

            if (editId === null) {
                await addCategory(category);
                alert("Category Added Successfully");
            } else {
                await updateCategory(editId, category);
                alert("Category Updated Successfully");
            }

            setName("");
            setImage("");
            setEditId(null);

            loadCategories();

        } catch (error) {

            console.error(error);
            alert("Unable to save category.");

        }
    };

    const editCategory = (category) => {

        setEditId(category.id);
        setName(category.name);
        setImage(category.image);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    const removeCategory = async (id) => {

        if (window.confirm("Delete this category?")) {

            try {

                await deleteCategory(id);

                alert("Category Deleted Successfully");

                loadCategories();

            } catch (error) {

                console.error(error);
                alert("Unable to delete category.");

            }

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="category-page">

                    <h2>Category Management</h2>

                    {/* Form */}

                    <div className="category-form">

                        <input
                            type="text"
                            placeholder="Enter Category Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Enter Image URL"
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                        />

                        <button onClick={saveCategory}>
                            {editId ? "Update Category" : "Add Category"}
                        </button>

                    </div>

                    {/* Table */}

                    <div className="category-table">

                        <div className="table-responsive">

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>
                                        <th>Image</th>
                                        <th>Category Name</th>
                                        <th>Action</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {categories.length > 0 ? (

                                        categories.map((category) => (

                                            <tr key={category.id}>

                                                <td>{category.id}</td>

                                                <td>

                                                    <img
                                                        src={category.image}
                                                        alt={category.name}
                                                    />

                                                </td>

                                                <td>{category.name}</td>

                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="edit-btn"
                                                            onClick={() => editCategory(category)}
                                                        >
                                                            ✏️ Edit
                                                        </button>

                                                        <button
                                                            className="delete-btn"
                                                            onClick={() => removeCategory(category.id)}
                                                        >
                                                            🗑 Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="4"
                                                className="no-data"
                                            >
                                                No Categories Found
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Category;