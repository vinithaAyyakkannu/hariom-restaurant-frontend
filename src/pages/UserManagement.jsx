import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

import "./UserManagement.css";

function UserManagement() {

    const [users, setUsers] = useState([]);

    const [form, setForm] =useState({

        fullName:"",
        username:"",
        password:"",
        role:"WAITER",
        mobile:""

    });

    const [editingId,setEditingId]=useState(null);

    useEffect(()=>{

        loadUsers();

    },[]);

    const loadUsers=async()=>{

        try{

            const response=await axios.get(
                "https://hariom-restaurant-backend-3.onrender.com/api/users"
            );

            setUsers(response.data);

        }catch(error){

            console.log(error);

        }

    };

    const handleChange=(e)=>{

        setForm({

            ...form,
            [e.target.name]:e.target.value

        });

    };

    const clearForm=()=>{

        setEditingId(null);

        setForm({

            fullName:"",
            username:"",
            password:"",
            role:"WAITER",
            mobile:""

        });

    };

    const saveUser=async()=>{

        try{

            if(editingId){

                await axios.put(

                    `https://hariom-restaurant-backend-3.onrender.com/api/users/${editingId}`,

                    form

                );

                alert("User Updated");

            }

            else{

                await axios.post(

                    "https://hariom-restaurant-backend-3.onrender.com/api/users",

                    form

                );

                alert("User Added");

            }

            clearForm();

            loadUsers();

        }

        catch(error){

            console.log(error);

            alert("Operation Failed");

        }

    };

    const editUser=(user)=>{

        setEditingId(user.id);

        setForm({

            fullName:user.fullName,
            username:user.username,
            password:"",
            role:user.role,
            mobile:user.mobile

        });

    };

    const deleteUser=async(id)=>{

        if(!window.confirm("Delete this user?")) return;

        try{

            await axios.delete(

                `https://hariom-restaurant-backend-3.onrender.com/api/users/${id}`

            );

            loadUsers();

        }

        catch(error){

            console.log(error);

        }

    };

    const changeStatus=async(user)=>{

        try{

            await axios.put(

                `https://hariom-restaurant-backend-3.onrender.com/api/users/${user.id}/status?active=${!user.active}`

            );

            loadUsers();

        }

        catch(error){

            console.log(error);

        }

    };

    return (

<div className="admin-layout">

    <Sidebar />

    <div className="user-container">

        <h2>User Management</h2>

        <div className="user-form">

            <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
            />

            <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
            />

            <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
            />

            <input
                type="text"
                name="mobile"
                placeholder="Mobile"
                value={form.mobile}
                onChange={handleChange}
            />

            <select
                name="role"
                value={form.role}
                onChange={handleChange}
            >
                <option value="ADMIN">ADMIN</option>
                <option value="WAITER">WAITER</option>
            </select>

            <button
                className="save-btn"
                onClick={saveUser}
            >
                {editingId ? "Update User" : "Add User"}
            </button>

            {editingId && (
                <button
                    className="cancel-btn"
                    onClick={clearForm}
                >
                    Cancel
                </button>
            )}

        </div>

        <table className="user-table">

            <thead>

                <tr>

                    <th>ID</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Mobile</th>
                    <th>Status</th>
                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {users.map(user => (

                    <tr key={user.id}>

                        <td>{user.id}</td>
                        <td>{user.fullName}</td>
                        <td>{user.username}</td>
                        <td>{user.role}</td>
                        <td>{user.mobile}</td>
                        <td>{user.active ? "Active" : "Inactive"}</td>

                        <td>

                            <button
                                className="edit-btn"
                                onClick={() => editUser(user)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteUser(user.id)}
                            >
                                Delete
                            </button>

                            <button
                                className="status-btn"
                                onClick={() => changeStatus(user)}
                            >
                                {user.active ? "Disable" : "Enable"}
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    </div>

</div>

);
}

export default UserManagement;