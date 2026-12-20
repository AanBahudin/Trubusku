import ContactPage from "@/modules/contacts/pages/ContactPage.tsx";
import LandingGaleriPage from "@/modules/gallery/pages/LandingGaleriPage";
import Homepage from "@/modules/home/pages/Homepage";
import ClientPage from "@/modules/klien/pages/ClientPage";
// import LandingLayananPage from "@/modules/layanan/pages/LandingLayananPage";
import LandingProductDetail from '@/modules/productDetail/pages/ProductDetailPage'
import LandingProductPage from "@/modules/products/pages/LandingProductPage";
import ProjectsPage from "@/modules/projects/pages/ProjectsPage";
import LandingLayout from "@/shared/pages/LandingLayout";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
      path: "/",
      element: <LandingLayout />,
      children: [
        { index: true, element: <Homepage /> },
        { path: "produk", id: "produk", element: <LandingProductPage /> },
        { path: "produk/:id", id: "detail_produk", element: <LandingProductDetail /> },
        // { path: "layanan", id: "layanan", element: <LandingLayananPage /> },
        { path: "kontak", id: "kontak", element: <ContactPage /> },
        { path: "client", id: "client", element: <ClientPage /> },
        { path: "portfolio", id: "portfolio", element: <ProjectsPage /> },
        { path: "galeri", id: "galeri", element: <LandingGaleriPage /> },
      ],
    },
  ],
  {
    basename: "/Trubusku",
  }
);


export default router