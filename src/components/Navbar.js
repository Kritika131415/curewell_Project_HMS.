import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.brand}>CureWell</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>View Doctors</Link>
        <Link to="/specializations" style={styles.link}>View Specializations</Link>
        <Link to="/todays-surgery" style={styles.link}>View Today's Surgery</Link>
        <Link to="/add-doctors" style={styles.link}>Add Doctor</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#0A0A0A",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  brand: {
    color: "#00AEEF",
    fontSize: "24px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    gap: "25px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.3s ease",
  }
};

export default Navbar;
