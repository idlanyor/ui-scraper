import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans antialiased overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto bg-gray-900 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
