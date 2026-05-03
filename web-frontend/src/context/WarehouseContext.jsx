import React, { createContext, useContext, useEffect, useReducer } from "react";
import {
  fetchZones,
  fetchCameras,
  fetchAlerts,
  fetchInventory,
  fetchActivityLog,
  fetchDetectionStats,
  subscribeToDetections,
} from "../lib/database"; // ✅ FIX PATH

const WarehouseContext = createContext();

const initialState = {
  sidebarCollapsed: false,

  zones: [],
  cameras: [],
  alerts: [],
  inventory: [],
  activity: [],
  detections: [],
  stats: null,

  loading: true,
};

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_SIDEBAR":
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };

    case "SET_ALL_DATA":
      return {
        ...state,
        zones: action.payload.zones,
        cameras: action.payload.cameras,
        alerts: action.payload.alerts,
        inventory: action.payload.inventory,
        activity: action.payload.activity,
        stats: action.payload.stats,
        loading: false,
      };

    case "SET_DETECTIONS":
      return { ...state, detections: action.payload };

    default:
      return state;
  }
}

export const WarehouseProvider = ({ children, isAuthenticated, userProfile }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (!isAuthenticated || !userProfile?.warehouseId) return;

    const warehouseId = userProfile.warehouseId;

    // 🔥 LOAD SEMUA DATA
    const loadData = async () => {
      try {
        const [
          zones,
          cameras,
          alerts,
          inventory,
          activity,
          stats,
        ] = await Promise.all([
          fetchZones(warehouseId),
          fetchCameras(warehouseId),
          fetchAlerts(warehouseId),
          fetchInventory(warehouseId),
          fetchActivityLog(warehouseId),
          fetchDetectionStats(warehouseId),
        ]);

        dispatch({
          type: "SET_ALL_DATA",
          payload: { zones, cameras, alerts, inventory, activity, stats },
        });
      } catch (err) {
        console.error("Error loading warehouse data:", err);
      }
    };

    loadData();

    // 🔥 REALTIME DETECTIONS
    const unsubscribe = subscribeToDetections(warehouseId, (data) => {
      dispatch({ type: "SET_DETECTIONS", payload: data });
    });

    return () => unsubscribe && unsubscribe();
  }, [isAuthenticated, userProfile]);

  return (
    <WarehouseContext.Provider value={{ state, dispatch }}>
      {children}
    </WarehouseContext.Provider>
  );
};

export const useWarehouse = () => useContext(WarehouseContext);