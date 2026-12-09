import { useState, useEffect } from 'react';

const services = [
  { id: 'gateway', name: 'API Gateway', port: '8080', icon: '🛡️' },
  { id: 'redis', name: 'Redis', port: '6379', icon: '◆' },
  { id: 'fastapi', name: 'FastAPI', port: '8000', icon: '⚡' },
  { id: 'elastic', name: 'Elasticsearch', port: '9200', icon: '🔍' },
  { id: 'prom', name: 'Prometheus', port: '9090', icon: '📊' },
];


const SystemsStatus = () => {
  const [checks, setChecks] = useState(
    services.map((s) => ({ ...s, status: 'checking', latency: null }))
  );

  useEffect(() => {
    services.forEach((service, index) => {
      const delay = 400 + index * 350;
      const latency = Math.floor(Math.random() * 28) + 8;

      setTimeout(() => {
        setChecks((prev) =>
          prev.map((item) =>
            item.id === service.id
              ? { ...item, status: 'online', latency }
              : item
          )
        );
      }, delay);
    });

    const interval = setInterval(() => {
      setChecks((prev) =>
        prev.map((item) =>
          item.status === 'online'
            ? { ...item, latency: Math.floor(Math.random() * 28) + 8 }
            : item
        )
      );
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const allOnline = checks.every((c) => c.status === 'online');

  return (
    <div className="card-glass rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              allOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400 animate-pulse'
            }`}
          />
          <span className="font-mono text-xs text-zinc-400">systems_status</span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400/80">
          {allOnline ? 'ALL SYSTEMS ONLINE' : 'CHECKING...'}
        </span>
      </div>

      <div className="p-4 space-y-2">
        {checks.map((service) => (
          <div
            key={service.id}
            className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm">{service.icon}</span>
              <div>
                <p className="font-mono text-xs text-white">{service.name}</p>
                <p className="font-mono text-[10px] text-zinc-600">:{service.port}</p>
              </div>
            </div>
            <div className="text-right">
              {service.status === 'checking' ? (
                <span className="font-mono text-[10px] text-amber-400/80">ping...</span>
              ) : (
                <>
                  <span className="font-mono text-[10px] text-emerald-400">online</span>
                  <p className="font-mono text-[10px] text-zinc-600">{service.latency}ms</p>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemsStatus;
