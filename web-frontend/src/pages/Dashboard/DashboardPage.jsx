import { useWarehouse } from '../../context/WarehouseContext';
import {
  Package, AlertTriangle, Camera, TrendingUp,
  Activity, Clock, Zap, ArrowUpRight, ArrowDownRight,
  Eye, Cpu, Bug
} from 'lucide-react';
import { StatusDot } from '../../components/icons/PestIcons';
import './DashboardPage.css';

/* ===== KPI CARD ===== */
function KPICard({ icon: Icon, label, value, change, changeType, color, delay }) {
  return (
    <div className="kpi-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="kpi-card-top">
        <div className="kpi-icon" style={{ background: `${color}15`, color }}>
          <Icon size={20} />
        </div>
        {change && (
          <span className={`kpi-change ${changeType}`}>
            {changeType === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {change}
          </span>
        )}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}

/* ===== CAMERA ===== */
function CameraFeed({ camera, index }) {
  const isOnline = camera?.status === 'online';

  return (
    <div className={`camera-feed ${!isOnline ? 'offline' : ''}`} style={{ animationDelay: `${index * 80}ms` }}>
      <div className="camera-feed-display">
        {isOnline ? <div className="camera-grid-overlay"></div> : <span>OFFLINE</span>}
      </div>
      <div className="camera-feed-info">
        <div className="camera-feed-name">
          <StatusDot status={isOnline ? 'online' : 'offline'} />
          {camera?.name || 'Camera'}
        </div>
      </div>
    </div>
  );
}

/* ===== ACTIVITY ===== */
function ActivityItem({ log, index }) {
  return (
    <div className="activity-item" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="activity-dot"></div>
      <div className="activity-content">
        <p><strong>{log?.user_name || 'System'}</strong> {log?.action || '-'}</p>
      </div>
    </div>
  );
}

/* ===== MAIN ===== */
export default function DashboardPage() {
  const { state } = useWarehouse();

  // 🔥 SAFE DATA (ANTI ERROR)
  const stats = state?.stats || {
    today: 0,
    week: 0,
    total: 0,
    camerasOnline: 0,
    camerasTotal: 0
  };

  const activity = state?.activity || [];
  const alerts = state?.alerts || [];
  const inventory = state?.inventory || [];
  const cameras = state?.cameras || [];

  const recentLogs = activity.slice(0, 8);
  const unreadAlerts = alerts.filter(a => a.status === 'unread');

  const totalInventory = inventory.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const camerasOnline = stats.camerasOnline || cameras.filter(c => c.status === 'online').length;
  const camerasTotal = stats.camerasTotal || cameras.length;

  return (
    <div className="page dashboard-page">

      {/* KPI */}
      <div className="grid-4">
        <KPICard
          icon={Bug}
          label="Pest Detections Today"
          value={stats.today}
          change={stats.today > 0 ? 'Active' : 'Clear'}
          changeType={stats.today > 0 ? 'down' : 'up'}
          color="#d95459"
          delay={0}
        />

        <KPICard
          icon={Package}
          label="Total Inventory"
          value={totalInventory}
          change="Tracked"
          changeType="up"
          color="#7c6cf0"
          delay={80}
        />

        <KPICard
          icon={AlertTriangle}
          label="Active Alerts"
          value={unreadAlerts.length}
          change={unreadAlerts.length > 0 ? 'Action needed' : 'Clear'}
          changeType="down"
          color="#d95459"
          delay={160}
        />

        <KPICard
          icon={Camera}
          label="Cameras Online"
          value={`${camerasOnline}/${camerasTotal}`}
          change="Live"
          changeType="up"
          color="#3db8a9"
          delay={240}
        />
      </div>

      {/* STATS */}
      <div className="dashboard-stats-row">
        <div>Model: YOLOv8</div>
        <div>This Week: {stats.week}</div>
        <div>Total: {stats.total}</div>
      </div>

      {/* GRID */}
      <div className="dashboard-grid">

        {/* CAMERAS */}
        <div className="dashboard-section">
          <h2><Eye size={18}/> Cameras</h2>
          <div className="camera-grid">
            {cameras.map((cam, i) => (
              <CameraFeed key={cam.id || i} camera={cam} index={i} />
            ))}
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="dashboard-section">
          <h2><Activity size={18}/> Activity</h2>

          {recentLogs.length > 0 ? (
            recentLogs.map((log, i) => (
              <ActivityItem key={log.id || i} log={log} index={i} />
            ))
          ) : (
            <p>No activity</p>
          )}
        </div>

      </div>

      {/* SYSTEM */}
      <div className="dashboard-section">
        <h2><Cpu size={18}/> System</h2>
        <div>Database: Connected</div>
      </div>

    </div>
  );
}