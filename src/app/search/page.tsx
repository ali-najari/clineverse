import SearchPageModule from "@/modules/search-page";
import AppLayout from "@/shared/components/app-layout";
import { Suspense } from "react";

const SearchPage = () => {
  return (
    <Suspense>
      <AppLayout>
        <SearchPageModule />
      </AppLayout>
    </Suspense>
  );
};

export default SearchPage;
