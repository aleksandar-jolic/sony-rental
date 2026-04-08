import './BackgroundLayout.css';

function BackgroundLayout({ children }) {
  return (
    <main className="flex-grow-1 sony-background-layout">
      <div className="sony-background-overlay"></div>
      <div className="sony-background-content">
        {children}
      </div>
    </main>
  );
}

export default BackgroundLayout;