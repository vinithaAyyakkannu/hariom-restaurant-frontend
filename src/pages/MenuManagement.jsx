import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "./MenuManagement.css";

function MenuManagement() {

    const [menus, setMenus] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState(null);

    const [menu, setMenu] = useState({

        name: "",

        description: "",

        image: "",

        price: "",

        oilPrice: "",

        butterPrice: "",

        available: true,

        category: {

            id: ""

        }

    });

    useEffect(() => {

        loadMenus();

        loadCategories();

    }, []);

    const loadMenus = () => {

        axios.get("https://hariom-restaurant-backend-3.onrender.com/api/menu")

            .then((res) => {

                setMenus(res.data);

            })

            .catch(console.log);

    };

    const loadCategories = () => {

        axios.get("https://hariom-restaurant-backend-3.onrender.com/api/categories")

            .then((res) => {

                setCategories(res.data);

            })

            .catch(console.log);

    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        if (name === "category") {

            setMenu({

                ...menu,

                category: {

                    id: value

                }

            });

        }

        else {

            setMenu({

                ...menu,

                [name]: type === "checkbox"
                    ? checked
                    : value

            });

        }

    };

    const resetForm = () => {

        setEditId(null);

        setMenu({

            name: "",

            description: "",

            image: "",

            price: "",

            oilPrice: "",

            butterPrice: "",

            available: true,

            category: {

                id: ""

            }

        });

    };

    const saveMenu = () => {

        if (menu.name.trim() === "") {

            alert("Food Name Required");

            return;

        }

        if (editId == null) {

            axios.post(

                "https://hariom-restaurant-backend-3.onrender.com/api/menu",

                menu

            )

            .then(() => {

                alert("Menu Added Successfully");

                resetForm();

                loadMenus();

            })

            .catch(console.log);

        }

        else {

            axios.put(

                `https://hariom-restaurant-backend-3.onrender.com/api/menu/${editId}`,

                menu

            )

            .then(() => {

                alert("Menu Updated Successfully");

                resetForm();

                loadMenus();

            })

            .catch(console.log);

        }

    };

    const editMenu = (item) => {

        setEditId(item.id);

        setMenu({

            name: item.name,

            description: item.description,

            image: item.image,

            price: item.price,

            oilPrice: item.oilPrice,

            butterPrice: item.butterPrice,

            available: item.available,

            category: {

                id: item.category?.id || ""

            }

        });

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

    const deleteMenu = (id) => {

        if (!window.confirm("Delete this menu?")) return;

        axios.delete(

            `https://hariom-restaurant-backend-3.onrender.com/api/menu/${id}`

        )

        .then(() => {

            alert("Menu Deleted Successfully");

            loadMenus();

        })

        .catch(console.log);

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="menu-page">

                    <h2 className="page-title">

                        🍽 Menu Management

                    </h2>

                    <div className="menu-form-card">
                                                <div className="form-grid">

                            <input
                                type="text"
                                name="name"
                                placeholder="Food Name"
                                value={menu.name}
                                onChange={handleChange}
                                className="menu-input"
                            />

                            <select
                                name="category"
                                value={menu.category.id}
                                onChange={handleChange}
                                className="menu-input"
                            >
                                <option value="">Select Category</option>

                                {
                                    categories.map((cat) => (

                                        <option
                                            key={cat.id}
                                            value={cat.id}
                                        >
                                            {cat.name}
                                        </option>

                                    ))
                                }

                            </select>

                            <input
                                type="number"
                                name="price"
                                placeholder="Normal Price"
                                value={menu.price}
                                onChange={handleChange}
                                className="menu-input"
                            />

                            <input
                                type="number"
                                name="oilPrice"
                                placeholder="Oil Price"
                                value={menu.oilPrice}
                                onChange={handleChange}
                                className="menu-input"
                            />

                            <input
                                type="number"
                                name="butterPrice"
                                placeholder="Butter Price"
                                value={menu.butterPrice}
                                onChange={handleChange}
                                className="menu-input"
                            />

                            <input
                                type="text"
                                name="image"
                                placeholder="Image URL"
                                value={menu.image}
                                onChange={handleChange}
                                className="menu-input"
                            />

                        </div>

                        <textarea
                            name="description"
                            placeholder="Description"
                            value={menu.description}
                            onChange={handleChange}
                            className="menu-textarea"
                        />

                        {

                            menu.image &&

                            <div className="preview-container">

                                <img
                                    src={menu.image}
                                    alt="Preview"
                                    className="preview-image"
                                />

                            </div>

                        }

                        <div className="available-row">

                            <label className="checkbox-label">

                                <input
                                    type="checkbox"
                                    name="available"
                                    checked={menu.available}
                                    onChange={handleChange}
                                />

                                Available

                            </label>

                        </div>

                        <div className="button-group">

                            <button
                                className="save-btn"
                                onClick={saveMenu}
                            >

                                {
                                    editId
                                        ? "Update Menu"
                                        : "Add Menu"
                                }

                            </button>

                            <button
                                className="clear-btn"
                                onClick={resetForm}
                            >
                                Clear
                            </button>

                        </div>

                    </div>

                    <div className="search-container">

                        <input
                            type="text"
                            placeholder="🔍 Search Menu..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="search-input"
                        />

                    </div>

                    <div className="table-container">

                        <table className="menu-table">

                            <thead>

                                <tr>

                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Oil</th>
                                    <th>Butter</th>
                                    <th>Status</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>
  {menus
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
    .map((item) => (
      <tr key={item.id}>
        <td>{item.id}</td>

        <td>
          <img
            src={item.image}
            alt={item.name}
            className="table-image"
          />
        </td>

        <td>{item.name}</td>

        <td className="description-cell">
          {item.description}
        </td>

        <td>{item.category?.name}</td>

        <td>₹ {item.oilPrice}</td>

        <td>₹ {item.butterPrice}</td>

        <td>
          {item.available ? (
            <span className="status available">
              Available
            </span>
          ) : (
            <span className="status unavailable">
              Not Available
            </span>
          )}
        </td>

        <td className="action-buttons">
          <button
            className="edit-btn"
            onClick={() => editMenu(item)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteMenu(item.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    ))}

  {menus.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  ).length === 0 && (
    <tr>
      <td colSpan="10" className="no-data">
        No Menu Items Found
      </td>
    </tr>
  )}
</tbody>
</table>

</div>

</div>

</div>

</div>
);

}

export default MenuManagement;