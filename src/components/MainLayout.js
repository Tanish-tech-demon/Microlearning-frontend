import Sidebar from './Sidebar';

export default function  MainLayout({ children }) {
   // Example: get user data from localStorage (or you could fetch it from context/state)
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={{ display: 'flex' }}>
     {/* Pass user as a prop */} 
     <Sidebar user={user} />
      <main style={{ flexGrow: 1, padding: '24px' }}>
        {children}
      </main>
    </div>
  );
}
