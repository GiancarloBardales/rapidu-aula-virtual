import Sidebar from "../../components/Sidebar.jsx";

export default function AppLayout({ children }){
  return (
    <div className="container">
      <div className="appShell">
        <Sidebar />
        <main className="main glass">{children}</main>
      </div>
    </div>
  );
}
