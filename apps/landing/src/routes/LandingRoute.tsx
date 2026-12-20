import ContactPage from "@/modules/contacts/pages/ContactPage.tsx";
import GalleryPage from "@/modules/gallery/pages/GalleryPage";
import Homepage from "@/modules/home/pages/Homepage";
import ClientPage from "@/modules/klien/pages/ClientPage";
import ServicesPage from "@/modules/layanan/pages/ServicesPage";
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
        { path: "layanan", id: "layanan", element: <ServicesPage /> },
        { path: "kontak", id: "kontak", element: <ContactPage /> },
        { path: "client", id: "client", element: <ClientPage /> },
        { path: "portfolio", id: "portfolio", element: <ProjectsPage /> },
        { path: "galeri", id: "galeri", element: <GalleryPage /> },
      ],
    },
  ],
  {
    basename: "/Trubusku",
  }
);


export default router