// frontend/src/App.jsx
import React, { useEffect, useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import InsightsPanel from './components/InsightsPanel'
import { API_BASE } from './config'

export default function App(){
  // this flag increments to tell child components to refresh
  const [refreshTick, setRefreshTick] = useState(0);

  // set a single place to refetch list: TaskList fetches on its own,
  // but we pass a function to flip this flag so Insights can refresh too.
  function triggerRefresh() {
    setRefreshTick(t => t + 1);
  }

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Task Tracker</h1>
      <TaskForm onCreated={triggerRefresh} />
      <div style={{ display: 'flex', gap: 20, marginTop: 20 }}>
        <div style={{ flex: 2 }}>
          {/* We also pass the refresh flag as a prop so TaskList can detect parent's refresh if necessary */}
          <TaskList onUpdated={triggerRefresh} />
        </div>
        <div style={{ flex: 1 }}>
          <InsightsPanel refreshFlag={refreshTick} />
        </div>
      </div>
    </div>
  )
}
