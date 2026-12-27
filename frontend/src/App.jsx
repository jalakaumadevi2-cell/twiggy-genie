
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, ChefHat, Heart, Leaf, MapPin,
  Menu, MessageCircle, Send, ShieldCheck, ShoppingBag, Sparkles,
  Utensils, User, X, Clock, Star, Plus
} from "lucide-react";
import "./App.css";

//const API = "http://localhost:5000";
const API = "https://twiggy-genie-fbav.onrender.com";

const dishes = [
  { id: 1, name: "Hyderabadi Dum Biryani", category: "Biryani", type: "Non-Veg", price: 280, rating: 4.9, time: "30 min", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=900" },
  { id: 2, name: "Masala Dosa", category: "South Indian", type: "Veg", price: 120, rating: 4.8, time: "20 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900" },
  { id: 3, name: "Classic Cheese Burger", category: "Fast Food", type: "Non-Veg", price: 190, rating: 4.7, time: "20 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900" },
  { id: 4, name: "Italian Margherita Pizza", category: "Fast Food", type: "Veg", price: 320, rating: 4.8, time: "25 min", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900" },
  { id: 5, name: "Creamy Alfredo Pasta", category: "Italian", type: "Veg", price: 260, rating: 4.6, time: "25 min", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900" },
  { id: 6, name: "Fresh Garden Salad", category: "Healthy", type: "Veg", price: 180, rating: 4.7, time: "15 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900" },
  { id: 7, name: "Fresh Sushi Platter", category: "Asian", type: "Non-Veg", price: 420, rating: 4.8, time: "35 min", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900" },
  { id: 8, name: "Chocolate Ice Cream", category: "Desserts", type: "Veg", price: 100, rating: 4.9, time: "10 min", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900" },
  { id: 9, name: "Paneer Butter Masala", category: "Indian", type: "Veg", price: 240, rating: 4.8, time: "25 min", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900" },
  { id: 10, name: "Crispy French Fries", category: "Fast Food", type: "Veg", price: 110, rating: 4.6, time: "15 min", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900" },
  { id: 11, name: "Fluffy Pancakes", category: "Desserts", type: "Veg", price: 160, rating: 4.7, time: "20 min", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900" },
  { id: 12, name: "Creamy Tomato Soup", category: "Healthy", type: "Veg", price: 130, rating: 4.5, time: "15 min", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900" }
];

const categories = ["All", "Veg", "Non-Veg", "Biryani", "South Indian", "Fast Food", "Italian", "Healthy", "Desserts"];

function FoodImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className={`image-fallback ${className}`}><Utensils size={30} /><span>Image unavailable</span></div>;
  }

  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDish, setSelectedDish] = useState(dishes[0]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("twiggyToken") || "");
  const [authMode, setAuthMode] = useState("register");

  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hey there! 👋 I'm Twiggy Genie. Tell me what you're craving today!" }
  ]);

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const [profile, setProfile] = useState({
    name: "", email: "", password: "", city: "Hyderabad",
    address: "", diet: "veg", allergens: "", budget: "500"
  });

  const [profileMessage, setProfileMessage] = useState("");

  const filteredDishes = dishes.filter((dish) => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Veg" || selectedCategory === "Non-Veg") return dish.type === selectedCategory;
    return dish.category === selectedCategory;
  });

  const updateProfile = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  async function createProfile(e) {
    e.preventDefault();
    setProfileMessage("Creating your profile...");

    try {
      const response = await fetch(`${API}/api/eval/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profile,
          budget: Number(profile.budget),
          allergens: profile.allergens.split(",").map(x => x.trim()).filter(Boolean)
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || "Profile creation failed");

      const receivedToken = data.token || data.accessToken;
      if (!receivedToken) throw new Error("Server did not return a token.");

      localStorage.setItem("twiggyToken", receivedToken);
      setToken(receivedToken);
      setProfileMessage("Profile created successfully!");
      setProfileOpen(false);
    } catch (error) {
      setProfileMessage(error.message);
    }
  }

  async function signIn(e) {
    e.preventDefault();
    setProfileMessage("Signing in...");

    try {
      const response = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: profile.email,
          password: profile.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.token) {
        throw new Error("Server did not return a login token.");
      }

      localStorage.setItem("twiggyToken", data.token);
      setToken(data.token);
      setProfileMessage("Login successful!");
      setProfileOpen(false);
      setProfile(prev => ({ ...prev, password: "" }));
    } catch (error) {
      setProfileMessage(error.message);
    }
  }

  function signOut() {
    localStorage.removeItem("twiggyToken");
    setToken("");
    setProfileOpen(false);
    setProfileMessage("");
    setProfile(prev => ({ ...prev, password: "" }));
    setAuthMode("register");
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userMessage = prompt.trim();

    if (!token) {
      setMessages(old => [...old,
        { role: "user", text: userMessage },
        { role: "assistant", text: "Please create your food profile first." }
      ]);
      setPrompt("");
      setProfileOpen(true);
      return;
    }

    setMessages(old => [...old, { role: "user", text: userMessage }]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/api/agent/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || "Unable to get a response");

      setMessages(old => [...old, {
        role: "assistant",
        text: data.reply || data.response || data.message || "No response received."
      }]);
    } catch (error) {
      setMessages(old => [...old, {
        role: "assistant",
        text: error.message.includes("429")
          ? "The AI service has temporarily reached its free-tier request limit. Please try again later."
          : `Sorry, something went wrong: ${error.message}`
      }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon"><ChefHat size={25} /></span>
          <span>Twiggy<span className="logo-highlight">Genie</span></span>
        </a>

        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#explore" onClick={() => setMobileMenu(false)}>Explore Food</a>
          <a href="#story" onClick={() => setMobileMenu(false)}>Our Story</a>
          <a href="#why-us" onClick={() => setMobileMenu(false)}>Why Twiggy</a>
        </nav>

        <div className="nav-actions">
          <button className="profile-button" onClick={() => {
            setAuthMode("register");
            setProfileOpen(true);
          }}>
            <User size={17} /> {token ? "My Profile" : "Create Profile"}
          </button>
          <button className="chat-nav-button" onClick={() => setChatOpen(true)}>
            <Sparkles size={17} /> Ask Twiggy
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={16} /> YOUR PERSONAL FOOD COMPANION</span>
            <h1>Good food.<br /><em>Great feelings.</em></h1>
            <p>Discover flavours you'll love. Let your personal AI food assistant make every meal a little more magical.</p>
            <div className="hero-buttons">
              <a href="#explore" className="primary-button">Explore delicious food <ArrowRight size={18} /></a>
              <button className="outline-button" onClick={() => setChatOpen(true)}><MessageCircle size={18} /> Chat with Twiggy</button>
            </div>
            <div className="hero-stats">
              <div><strong>3000+</strong><span>Dishes to explore</span></div>
              <div><strong>120+</strong><span>Restaurants</span></div>
              <div><strong>AI</strong><span>Personalized choices</span></div>
            </div>
          </div>
          <div className="hero-note">
            <Heart size={20} fill="currentColor" />
            <div><strong>Made for your cravings</strong><span>Food that fits your lifestyle.</span></div>
          </div>
        </section>

        <section className="intro-section">
          <div>
            <span className="section-label">A LITTLE FOOD MAGIC</span>
            <h2>Every craving has<br />a <em>story.</em></h2>
          </div>
          <p>From comfort classics to exciting new flavours, Twiggy Genie helps you discover food that matches your taste, diet, budget and mood.</p>
        </section>

        <section className="explore-section" id="explore">
          <div className="section-heading">
            <div>
              <span className="section-label">FRESH FROM OUR KITCHEN</span>
              <h2>Find your <em>favourite.</em></h2>
              <p>Explore a world of flavours, one delicious bite at a time.</p>
            </div>
            <Utensils className="heading-decoration" size={44} />
          </div>

          <div className="category-list">
            {categories.map(category => (
              <button key={category}
                className={selectedCategory === category ? "category-chip active" : "category-chip"}
                onClick={() => setSelectedCategory(category)}>
                {category}
              </button>
            ))}
          </div>

          <div className="dish-grid">
            {filteredDishes.map(dish => (
              <article className={`dish-card ${selectedDish.id === dish.id ? "selected" : ""}`}
                key={dish.id} onClick={() => setSelectedDish(dish)}>
                <div className="dish-image-wrap">
                  <FoodImage src={dish.image} alt={dish.name} className="dish-image" />
                  <span className={`food-type ${dish.type === "Veg" ? "veg" : "nonveg"}`}><span></span>{dish.type}</span>
                  <button className="heart-button" onClick={e => e.stopPropagation()} aria-label="Add to favourites"><Heart size={18} /></button>
                </div>
                <div className="dish-info">
                  <div className="dish-category">{dish.category}</div>
                  <h3>{dish.name}</h3>
                  <div className="dish-meta">
                    <span><Star size={14} fill="currentColor" /> {dish.rating}</span>
                    <span><Clock size={14} /> {dish.time}</span>
                  </div>
                  <div className="dish-bottom">
                    <strong>₹{dish.price}</strong>
                    <button className="add-button" onClick={e => { e.stopPropagation(); setChatOpen(true); setPrompt(`Find ${dish.name}`); }}>
                      <Plus size={17} /> Ask Twiggy
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="featured-section">
          <div className="featured-image">
            <FoodImage src={selectedDish.image} alt={selectedDish.name} />
            <div className="featured-badge"><Sparkles size={15} /> YOUR SELECTED DISH</div>
          </div>
          <div className="featured-content">
            <span className="section-label">A TASTE WORTH EXPLORING</span>
            <h2>{selectedDish.name}</h2>
            <p>A delicious choice waiting to be explored. Ask Twiggy to find matching restaurants, check availability and help you order.</p>
            <div className="featured-details">
              <span><Star size={17} fill="currentColor" /> {selectedDish.rating} Rating</span>
              <span><Clock size={17} /> {selectedDish.time}</span>
              <span><Leaf size={17} /> {selectedDish.type}</span>
            </div>
            <h3 className="featured-price">₹{selectedDish.price}</h3>
            <button className="primary-button" onClick={() => { setPrompt(`Find ${selectedDish.name}`); setChatOpen(true); }}>
              Explore this dish <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-copy">
            <span className="section-label">MORE THAN JUST A MEAL</span>
            <h2>Food is how we<br /><em>feel at home.</em></h2>
            <p>The best meals are the ones that understand you. Your preferences, your allergies, your budget and the flavours you enjoy.</p>
            <p>Twiggy Genie brings personalized food discovery and AI assistance together, so choosing your next meal feels effortless.</p>
            <button className="text-link" onClick={() => setChatOpen(true)}>Meet your food assistant <ArrowUpRight size={18} /></button>
          </div>
          <div className="story-images">
            <FoodImage src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900" alt="Fresh soup" className="story-image story-image-one" />
            <FoodImage src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900" alt="Fresh colourful food bowl" className="story-image story-image-two" />
            <div className="story-caption"><Heart size={18} /> Made with a love for good food</div>
          </div>
        </section>

        <section className="why-section" id="why-us">
          <div className="why-heading">
            <span className="section-label">THE TWIGGY DIFFERENCE</span>
            <h2>Your food journey,<br /><em>made personal.</em></h2>
          </div>
          <div className="feature-grid">
            <div className="feature-card"><div className="feature-icon"><Bot /></div><h3>AI Food Assistant</h3><p>Talk naturally and discover dishes that match what you're craving.</p></div>
            <div className="feature-card"><div className="feature-icon"><ShieldCheck /></div><h3>Diet-Aware Choices</h3><p>Your dietary preferences and allergens are considered when recommending food.</p></div>
            <div className="feature-card"><div className="feature-icon"><ShoppingBag /></div><h3>Smart Ordering</h3><p>Explore menus, manage your cart and review your order before placing it.</p></div>
            <div className="feature-card"><div className="feature-icon"><MapPin /></div><h3>Local Discovery</h3><p>Explore restaurants and dishes available in your registered city.</p></div>
          </div>
        </section>

        <section className="chicken-feature">
          <div className="chicken-overlay"></div>
          <div className="chicken-content">
            <span className="section-label">A LITTLE EXTRA DELICIOUSNESS</span>
            <h2>Big flavours.<br /><em>Happy cravings.</em></h2>
            <p>Let Twiggy help you discover your next favourite meal.</p>
            <button className="light-button" onClick={() => setChatOpen(true)}>Find my next meal <ArrowRight size={18} /></button>
          </div>
          <div className="chicken-image">
            <FoodImage src="/chicken-sauce-ad.jpg" alt="Crispy chicken pieces coated in glossy sauce" />
          </div>
        </section>

        <section className="cta-section">
          <span className="section-label">READY TO EXPLORE?</span>
          <h2>Your next favourite meal<br />is just a <em>chat away.</em></h2>
          <p>Tell Twiggy what you're craving. Let's find something delicious.</p>
          <button className="primary-button" onClick={() => setChatOpen(true)}>Start a conversation <MessageCircle size={18} /></button>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo footer-logo"><span className="logo-icon"><ChefHat size={23} /></span><span>Twiggy<span className="logo-highlight">Genie</span></span></a>
        <p>Made with love for people who love good food.</p>
        <div className="footer-links"><a href="#home">Home</a><a href="#explore">Explore</a><a href="#story">Our Story</a></div>
        <span className="copyright">© 2026 Twiggy Genie. All rights reserved.</span>
      </footer>

      {profileOpen && (
        <div className="modal-backdrop" onClick={() => setProfileOpen(false)}>
          <div className="profile-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setProfileOpen(false)}><X /></button>
            <div className="modal-icon"><User size={25} /></div>
            <span className="section-label">YOUR FOOD PROFILE</span>
            <h2>{authMode === "login" ? "Welcome back!" : "Let's get to know you."}</h2>
            <p>{authMode === "login" ? "Sign in to continue your food journey." : "Set up your preferences for personalized food discovery."}</p>

            <form onSubmit={authMode === "login" ? signIn : createProfile}>
              {authMode === "register" && (
                <label>Full name<input name="name" value={profile.name} onChange={updateProfile} required /></label>
              )}

              <label>Email address<input name="email" type="email" value={profile.email} onChange={updateProfile} required /></label>
              <label>Password<input name="password" type="password" value={profile.password} onChange={updateProfile} required /></label>

              {authMode === "register" && (
                <>
                  <label>City<select name="city" value={profile.city} onChange={updateProfile}>{["Hyderabad", "Bengaluru", "Mumbai", "Delhi", "Chennai", "Pune"].map(city => <option key={city}>{city}</option>)}</select></label>
                  <label>Delivery address<input name="address" value={profile.address} onChange={updateProfile} required /></label>
                  <label>Food preference<select name="diet" value={profile.diet} onChange={updateProfile}><option value="veg">Vegetarian</option><option value="non-veg">Non-Vegetarian</option><option value="vegan">Vegan</option><option value="jain">Jain</option></select></label>
                  <label>Allergens (comma separated)<input name="allergens" value={profile.allergens} onChange={updateProfile} placeholder="Peanut, dairy..." /></label>
                  <label>Budget (₹)<input name="budget" type="number" min="1" value={profile.budget} onChange={updateProfile} required /></label>
                </>
              )}

              <button className="primary-button full-button" type="submit">
                {authMode === "login" ? "Sign In" : "Create my profile"}
                <ArrowRight size={18} />
              </button>

              {profileMessage && <p className="form-message">{profileMessage}</p>}
            </form>

            <div className="profile-auth-actions">
              {token ? (
                <button type="button" className="profile-button" onClick={signOut}>
                  Sign Out
                </button>
              ) : authMode === "register" ? (
                <p>
                  Already have an account?{" "}
                  <button type="button" className="text-link" onClick={() => {
                    setAuthMode("login");
                    setProfileMessage("");
                  }}>
                    Sign In
                  </button>
                </p>
              ) : (
                <p>
                  Don't have an account?{" "}
                  <button type="button" className="text-link" onClick={() => {
                    setAuthMode("register");
                    setProfileMessage("");
                  }}>
                    Create Profile
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {chatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar"><Bot size={23} /></div>
            <div><strong>Twiggy Genie</strong><span><span className="online-dot"></span> Your AI food assistant</span></div>
            <button onClick={() => setChatOpen(false)}><X /></button>
          </div>
          <div className="chat-messages">
            {messages.map((message, index) => <div key={index} className={`chat-message ${message.role}`}>{message.text}</div>)}
            {loading && <div className="chat-message assistant">Thinking...</div>}
          </div>
          <div className="chat-suggestions">
            {["Find biryani", "Show veg food", "View restaurants"].map(item => <button key={item} onClick={() => setPrompt(item)}>{item}</button>)}
          </div>
          <form className="chat-input" onSubmit={sendMessage}>
            <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Tell me what you're craving..." />
            <button type="submit" disabled={loading || !prompt.trim()}><Send size={19} /></button>
          </form>
        </div>
      )}
    </div>
  );
}
