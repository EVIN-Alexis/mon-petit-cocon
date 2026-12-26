import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Profile from './pages/Profile.jsx'
import { useStore } from './lib/store.js'

export default function App() {
  const store = useStore()

  return (
    <Routes>
      <Route element={<Layout profile={store.data.profile} />}>
        <Route index element={<Home />} />
        {['the', 'lecture', 'cinema'].map((kind) => (
          <Route key={kind} path={kind} element={<Collection key={kind} kind={kind} store={store} />} />
        ))}
        <Route path="profil" element={<Profile store={store} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
