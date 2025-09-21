import { lazy } from "react";
import Layout from "@/components/Layout";

const HomePage = lazy(() => import("@/pages/Home/HomePage"));
const CourseRegistrationDemo = lazy(() => import("@/pages/CourseRegistrationDemo"));

export default [
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/register", element: <CourseRegistrationDemo /> },
    ],
  },
];
