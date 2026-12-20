import { Suspense } from "react";
import AppLayout from "@/shared/components/app-layout";
import CategoryPageModule from "@/modules/category-page";

const CategoryPage = () => {
  return (
    <AppLayout>
      <Suspense fallback={null}>
        <CategoryPageModule />
      </Suspense>
    </AppLayout>
  );
};

export default CategoryPage;
