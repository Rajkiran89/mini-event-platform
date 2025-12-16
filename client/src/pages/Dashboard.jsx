import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(AuthContext); // Get logged in user info (contains user.id)
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch events when page loads
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("https://mini-event-backend.onrender.com/api/events");
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Handle RSVP
  const handleRSVP = async (eventId) => {
    try {
        await axios.put(`https://mini-event-backend.onrender.com/api/events/${eventId}/rsvp`);
        alert("RSVP Successful!");
        window.location.reload(); // Refresh to show updated count and status
    } catch (err) {
        alert(err.response?.data?.msg || "RSVP Failed");
    }
  };

  // Handle Delete (Only for organizers)
  const handleDelete = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await axios.delete(`https://mini-event-backend.onrender.com/api/events/${eventId}`);
        alert("Event Deleted");
        // Remove the event from the screen immediately
        setEvents(events.filter(event => event._id !== eventId)); 
      } catch (err) {
        alert(err.response?.data?.msg || "Delete Failed");
      }
    }
  };

  if (loading) return <div className="text-center mt-10">Loading events...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Upcoming Events</h2>
        {/* Link to Create Event Page */}
        <Link 
          to="/create-event" 
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Create Event
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="text-gray-500">No events found. Be the first to create one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              
              {/* Image Display */}
              <div className="h-48 bg-gray-300 flex items-center justify-center">
                 {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                 ) : (
                    <span className="text-gray-500">No Image</span>
                 )}
              </div>
              
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4">
                    {new Date(event.date).toLocaleDateString()} • {event.location}
                </p>
                <p className="text-gray-700 mb-4 line-clamp-2">{event.description}</p>
                
                {/* ACTION BUTTONS */}
                <div className="mt-4 flex flex-col gap-2">
                    {/* RSVP Section */}
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-blue-600">
                            {event.attendees.length} / {event.capacity} Attending
                        </span>
                        <button 
                            onClick={() => handleRSVP(event._id)}
                            // CHANGE COLOR based on status
                            className={`px-3 py-1 rounded text-sm text-white ${
                                event.attendees.includes(user?.id) 
                                ? "bg-green-500 cursor-default" 
                                : event.attendees.length >= event.capacity 
                                ? "bg-gray-400 cursor-not-allowed" 
                                : "bg-blue-500 hover:bg-blue-600"
                            }`}
                            // DISABLE if joined OR full
                            disabled={event.attendees.includes(user?.id) || event.attendees.length >= event.capacity}
                        >
                            {event.attendees.includes(user?.id) ? "Joined" : event.attendees.length >= event.capacity ? "Full" : "RSVP"}
                        </button>
                    </div>

                    {/* Delete Button - Safer Check */}
{/* We use String() to make sure we compare text vs text */}
{user && String(event.organizer) === String(user.id) && (
    <button 
        onClick={() => handleDelete(event._id)}
        className="w-full mt-2 bg-red-100 text-red-600 py-1 rounded hover:bg-red-200 text-sm"
    >
        Delete Event
    </button>
)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;