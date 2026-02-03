import { Outlet } from "react-router";

export const MainLayout = () => {
  return (
    <div>
      <div>Header</div>
      <Outlet />
    </div>
  )
}
