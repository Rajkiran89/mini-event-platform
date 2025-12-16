import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const CreateEvent = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Creates a special object for file uploads
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("date", formData.date);
    data.append("location", formData.location);
    data.append("capacity", formData.capacity);
    if (image) {
      data.append("image", image);
    }

    try {
      await axios.post("https://mini-event-backend.onrender.com/api/events", data, {
        headers: {
          "Content-Type": "multipart/form-data", // Important for files
          "x-auth-token": token,
        },
      });
      alert("Event Created!");
      navigate("/"); // Go back to dashboard
    } catch (err) {
      console.error(err);
      alert("Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Create New Event</h2>
      <form onSubmit={handleSubmit}>
        <input 
            type="text" placeholder="Event Title" required 
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setFormData({...formData, title: e.target.value})}
        />
        <textarea 
            placeholder="Description" required 
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        <input 
            type="datetime-local" required 
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setFormData({...formData, date: e.target.value})}
        />
        <input 
            type="text" placeholder="Location" required 
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setFormData({...formData, location: e.target.value})}
        />
        <input 
            type="number" placeholder="Capacity (Max Attendees)" required 
            className="w-full mb-4 p-2 border rounded"
            onChange={(e) => setFormData({...formData, capacity: e.target.value})}
        />
        
        <label className="block mb-2 font-bold">Event Image</label>
        <input 
            type="file" accept="image/*"
            className="w-full mb-6"
            onChange={(e) => setImage(e.target.files[0])}
        />

        <button 
            type="submit" 
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
            disabled={loading}
        >
            {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;