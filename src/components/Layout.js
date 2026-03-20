import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px", textAlign: "center" }}>
        {children}
      </div>
    </>
  );
}

export default Layout;