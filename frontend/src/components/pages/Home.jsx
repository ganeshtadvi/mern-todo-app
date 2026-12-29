import "./Home.css";
import { useNavigate } from "react-router";
import tickmark from "../../assets/tickmark.png";

const Home = () => {
  const navigate = useNavigate();

  const handleCreateTodoBtn = () => {
    const isLoggedIn = localStorage.getItem("loggedInUser");
    if (!isLoggedIn) {
      navigate("/login");
    }
    navigate('/dashboard')
  };

  return (
    <section className="hero-section">
      <div className="main-container">
        <div className="tickmark-container">
          <img className="hero-img" src={tickmark} alt="" />
        </div>
        <h1>Simple task management for calm, productive days.</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Libesit amet
          consectetur adipisicing elit. Libero, perferendis.
        </p>
        <button className="hero-create-todo-btn" onClick={handleCreateTodoBtn}>
          Create Your ToDo!
        </button>
      </div>
    </section>
  );
};

export default Home;
