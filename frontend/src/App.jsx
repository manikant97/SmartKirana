import { useState, useEffect } from 'react';
import kiranaHero from './assets/kirana_hero.png';

function App() {
  // Backend connection state
  const [backendStatus, setBackendStatus] = useState({
    connected: false,
    checking: true,
    data: null,
  });

  // Mock Inventory state
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Premium Basmati Rice', category: 'Grains', stock: 45, price: 120, unit: 'kg' },
    { id: 2, name: 'Organic Turmeric Powder', category: 'Spices', stock: 8, price: 85, unit: 'pack' },
    { id: 3, name: 'Fresh Alphonso Mangoes', category: 'Fruits', stock: 15, price: 450, unit: 'doz' },
    { id: 4, name: 'Pure Desi Ghee', category: 'Dairy', stock: 3, price: 650, unit: 'ltr' },
    { id: 5, name: 'Whole Wheat Atta', category: 'Grains', stock: 20, price: 280, unit: 'pack' },
  ]);

  // Transaction history for live feed
  const [transactions, setTransactions] = useState([
    { id: 1, item: 'Whole Wheat Atta', type: 'sale', qty: 2, time: '10 mins ago' },
    { id: 2, item: 'Premium Basmati Rice', type: 'restock', qty: 10, time: '1 hour ago' },
  ]);

  // Check backend health status on load
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health');
        if (response.ok) {
          const data = await response.json();
          setBackendStatus({
            connected: true,
            checking: false,
            data,
          });
        } else {
          setBackendStatus({
            connected: false,
            checking: false,
            data: null,
          });
        }
      } catch (error) {
        setBackendStatus({
          connected: false,
          checking: false,
          data: null,
        });
      }
    };

    checkBackend();
    // Poll every 10 seconds to detect when backend starts
    const interval = setInterval(checkBackend, 10000);
    return () => clearInterval(interval);
  }, []);

  // Handle mock inventory changes
  const handleStockChange = (id, amount) => {
    setInventory(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + amount);
          
          // Add transaction log
          if (amount !== 0) {
            const now = new Date();
            const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
            setTransactions(prevTx => [
              {
                id: Date.now(),
                item: item.name,
                type: amount > 0 ? 'restock' : 'sale',
                qty: Math.abs(amount),
                time: `at ${timeStr}`,
              },
              ...prevTx.slice(0, 4), // Keep last 5
            ]);
          }

          return { ...item, stock: newStock };
        }
        return item;
      })
    );
  };

  // Compute stats
  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => item.stock <= 10).length;
  const totalValue = inventory.reduce((acc, item) => acc + (item.stock * item.price), 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg shadow-teal-500/20">
              S
            </div>
            <div>
              <span className="font-extrabold text-xl bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">Smart</span>
              <span className="font-bold text-xl text-teal-400">Kirana</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-teal-400 transition-colors">Features</a>
            <a href="#dashboard" className="hover:text-teal-400 transition-colors">Live Demo</a>
            <a href="#api-status" className="hover:text-teal-400 transition-colors">API Connection</a>
          </nav>

          <div className="flex items-center gap-4">
            {/* Live API Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border ${
              backendStatus.connected 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            }`}>
              <span className={`w-2 h-2 rounded-full ${backendStatus.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400 animate-ping'}`} />
              {backendStatus.connected ? 'Server Live' : 'Server Offline'}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-8">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-sm text-slate-300">
              <span className="flex h-2 w-2 rounded-full bg-teal-400" />
              Empowering local retail digitally
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.15]">
              Your Neighborhood Store, <br />
              <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Now Digitally Smart.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              SmartKirana brings next-generation digital capabilities to local general stores. Automatically manage inventory, offer instant neighborhood deliveries, and track shop ledgers digitally.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#dashboard" 
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-teal-500/20"
              >
                Launch Live Demo
              </a>
              <a 
                href="#features" 
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-semibold transition-all"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm shadow-2xl">
              <img 
                src={kiranaHero} 
                alt="Smart Kirana Store Dashboard Visualization" 
                className="w-full h-auto object-cover transform hover:scale-102 transition duration-500"
              />
            </div>
          </div>
        </section>

        {/* Live Backend Connection Card */}
        <section id="api-status" className="p-1 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-900 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-[80px]" />
          <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-left">
              <h3 className="text-xl font-bold">Express API Connection</h3>
              <p className="text-slate-400 text-sm max-w-xl">
                This frontend connects directly to the Node.js Express server to fetch operational diagnostics and metrics.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 min-w-[280px]">
              {backendStatus.checking ? (
                <div className="flex items-center gap-3 text-slate-400 px-5 py-4 bg-slate-900/80 rounded-xl border border-slate-800">
                  <div className="w-5 h-5 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
                  <span className="text-sm font-medium">Checking API Status...</span>
                </div>
              ) : backendStatus.connected ? (
                <div className="flex-1 space-y-2 p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/20 text-left">
                  <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    Express Server Active
                  </div>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div><span className="font-semibold text-slate-300">Endpoint:</span> http://localhost:5000/api/health</div>
                    <div><span className="font-semibold text-slate-300">Backend Time:</span> {new Date(backendStatus.data.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 space-y-3 p-4 bg-amber-500/5 rounded-xl border border-amber-500/20 text-left">
                  <div className="flex items-center gap-2.5 text-amber-400 font-bold text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                    Server Connection Offline
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    To connect the live backend, open a terminal in the <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">backend/</code> folder and run <code className="text-amber-300 bg-slate-900 px-1 py-0.5 rounded">npm run dev</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold">Engineered for Everyday Grocery Stores</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              SmartKirana replaces old paper ledgers and manual stock auditing with an all-in-one smart local store toolkit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 transition-all group text-left space-y-4">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 font-bold text-lg group-hover:scale-110 transition duration-300">
                📊
              </div>
              <h3 className="text-xl font-bold group-hover:text-teal-400 transition-colors">Smart Inventory</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Live monitoring of grocery stock. Auto-calculate low stock alerts and generate restock order recommendations instantly.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 transition-all group text-left space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold text-lg group-hover:scale-110 transition duration-300">
                📔
              </div>
              <h3 className="text-xl font-bold group-hover:text-emerald-400 transition-colors">Digital Khata Ledger</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Say goodbye to paper ledger books. Keep transparent digital customer accounts with instant WhatsApp reminders.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-900 hover:border-slate-800 hover:bg-slate-900/60 transition-all group text-left space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold text-lg group-hover:scale-110 transition duration-300">
                ⚡
              </div>
              <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">Hyperlocal Orders</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Receive orders from regular local customers online. Arrange contactless payments and optimize delivery routes.
              </p>
            </div>
          </div>
        </section>

        {/* Live Interactive Dashboard Demo */}
        <section id="dashboard" className="space-y-8 scroll-mt-24">
          <div className="text-left space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight">Interactive Store Dashboard Demo</h2>
            <p className="text-slate-400 max-w-2xl">
              Interact with the live inventory model below to test the automated stock auditing capabilities.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 text-left space-y-2 shadow-inner">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Catalog Items</span>
              <div className="text-3xl font-black text-slate-100">{totalItems}</div>
            </div>
            <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 text-left space-y-2 shadow-inner">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Low Stock Indicators</span>
              <div className={`text-3xl font-black ${lowStockItems > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {lowStockItems} {lowStockItems > 0 && <span className="text-xs font-normal px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 ml-2">Needs Restock</span>}
              </div>
            </div>
            <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-900 text-left space-y-2 shadow-inner">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Estimated Inventory Valuation</span>
              <div className="text-3xl font-black text-teal-400">₹{totalValue.toLocaleString()}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Inventory Table */}
            <div className="lg:col-span-2 overflow-hidden rounded-xl border border-slate-900 bg-slate-950 shadow-2xl">
              <div className="p-6 bg-slate-900/40 border-b border-slate-900 flex justify-between items-center">
                <h3 className="font-bold text-lg">Active Inventory Items</h3>
                <span className="text-xs text-slate-500">Click to change stock levels</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-900 bg-slate-900/10 text-slate-400 font-semibold">
                      <th className="p-4">Item Details</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Stock Status</th>
                      <th className="p-4 text-right">Price</th>
                      <th className="p-4 text-center">Auditing Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60">
                    {inventory.map(item => (
                      <tr key={item.id} className="hover:bg-slate-900/20 transition-colors">
                        <td className="p-4 font-semibold text-slate-200">
                          {item.name}
                          <div className="text-xs font-normal text-slate-500 mt-0.5">Unit: {item.unit}</div>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-900 text-slate-400 border border-slate-800">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${item.stock <= 10 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-400'}`} />
                            <span className={`font-bold ${item.stock <= 10 ? 'text-amber-400' : 'text-slate-300'}`}>
                              {item.stock} {item.unit}
                            </span>
                            {item.stock <= 10 && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                                Low
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-right font-semibold text-slate-300">₹{item.price}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleStockChange(item.id, -1)}
                              disabled={item.stock === 0}
                              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-red-500/20 text-slate-300 hover:text-red-400 border border-slate-800 disabled:opacity-30 disabled:hover:bg-slate-900 disabled:hover:text-slate-300 transition-all font-semibold text-xs"
                              title="Register Sale"
                            >
                              Sell 1
                            </button>
                            <button
                              onClick={() => handleStockChange(item.id, 5)}
                              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 border border-slate-800 transition-all font-semibold text-xs"
                              title="Add Restock"
                            >
                              Restock +5
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Feed / Transaction Logs */}
            <div className="rounded-xl border border-slate-900 bg-slate-950 overflow-hidden shadow-2xl space-y-6">
              <div className="p-6 bg-slate-900/40 border-b border-slate-900">
                <h3 className="font-bold text-lg text-left">Live Store Auditing Log</h3>
              </div>
              <div className="px-6 pb-6 space-y-4">
                {transactions.length === 0 ? (
                  <p className="text-sm text-slate-500 text-left py-4">No audit transactions recorded yet.</p>
                ) : (
                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-900">
                    {transactions.map(tx => (
                      <div key={tx.id} className="flex gap-4 items-start text-left relative z-10">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          tx.type === 'sale' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {tx.type === 'sale' ? '↓' : '↑'}
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-slate-200">
                            {tx.type === 'sale' ? 'Sold' : 'Restocked'} {tx.qty}x {tx.item}
                          </p>
                          <span className="text-[10px] text-slate-500 block">{tx.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 mt-24 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-teal-500 flex items-center justify-center font-bold text-slate-950 text-xs">S</div>
            <span className="font-semibold text-slate-400">SmartKirana</span>
          </div>
          <p>© {new Date().getFullYear()} SmartKirana. Digital retail ecosystem.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
