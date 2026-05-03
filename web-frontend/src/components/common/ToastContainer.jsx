import { useWarehouse } from '../../context/WarehouseContext';
import { CheckCircle, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export default function ToastContainer() {
  const { state, dispatch } = useWarehouse();
  const toasts = state?.toasts || [];

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        const Icon = Info;

        return (
          <div key={toast.id}>
            <Icon size={18} />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}