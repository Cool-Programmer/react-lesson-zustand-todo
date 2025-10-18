import { Outlet } from "react-router-dom";
import { Container } from "@mui/material";

import Header from "../organisms/Header/Header";
import Footer from "../organisms/Footer/Footer";

const Layout = () => {
    return (
        <>
            <Header />
            <Container maxWidth="lg" sx={{mx: "auto", my: 4}}>
                <Outlet />
            </Container>
            <Footer />
        </>
    )
}

export default Layout;