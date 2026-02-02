import { Link, Route, Routes } from "react-router-dom";
import { UserList } from "./components/Users/UserList";
import Counter from "./components/counter/counter";
import { ProductList } from "./components/products/productList";

export default function AppRouter() {
  const navLinkStyle =
    "px-4 py-2 rounded-lg transition-colors hover:text-[#646cff]";
  const navContainerStyle =
    "flex gap-4 p-4 mb-8 bg-[#1a1a1a] border-b border-[#2f2f2f] justify-center sticky top-0 z-10";
  return (
    <div className="min-h-screen bg-[#242424] text-white/90 font-sans">
      <nav className={navContainerStyle}>
        <Link to="/" className={navLinkStyle}>
          Counter
        </Link>
        <Link to="/users" className={navLinkStyle}>
          Users
        </Link>
        <Link to="/products" className={navLinkStyle}>
          Products
        </Link>
      </nav>
      <nav className="container mx-auto px-4">
        <Routes>
          <Route path="/" element={<Counter />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/products" element={<ProductList />} />
          <Route
            path="*"
            element={
              <div className="text-center mt-20 text-2xl font-bold">
                404: Page Not Found
              </div>
            }
          />
        </Routes>
      </nav>
    </div>
  );
}
