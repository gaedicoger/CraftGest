import AppHeader from "./AppHeader";
import { Outlet } from "react-router";

function Layout () {
    return (
        <>
        <AppHeader />
        <Outlet />
        </>
    )
}

export default Layout