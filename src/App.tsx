import { Route, Routes } from "react-router"
import { MainLayout } from "./layouts/MainLayout/MainLayout"
import { AuthLayout } from "./layouts/AuthLayout/AuthLayout"
import { GamesLayout } from "./layouts/GamesLayout/GamesLayout"
import { MainPage } from "./pages"
import { LoginPage } from "./pages/auth/login"
import { RegisterPage } from "./pages/auth/register"
import { RoulettePage } from "./pages/games/roulette"
import { SlotsPage } from "./pages/games/slots"
import { HummerPage } from "./pages/games/hummer"

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<MainPage />}/>
      </Route>
      <Route path="auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route path="games" element={<GamesLayout />}>
        <Route path="roulette" element={<RoulettePage />} />
        <Route path="slots" element={<SlotsPage />} />
        <Route path="hummer" element={<HummerPage />} />
      </Route>
    </Routes>
  )
}

export default App
