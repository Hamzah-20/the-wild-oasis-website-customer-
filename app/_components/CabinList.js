import { unstable_noStore as noStore } from "next/cache";
import CabinCard from "@/app/_components/CabinCard";
import { getCabins } from "../_lib/data-service";

async function CabinList({ filter }) {
  try {
    // إضافة noStore لمنع التخزين المؤقت
    noStore();
    
    const cabins = await getCabins();

    if (!cabins || cabins.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-lg text-gray-600">No cabins available at the moment.</p>
        </div>
      );
    }

    let displayedCabins;
    switch (filter) {
      case "small":
        displayedCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
        break;
      case "medium":
        displayedCabins = cabins.filter(
          (cabin) => cabin.maxCapacity >= 4 && cabin.maxCapacity <= 7
        );
        break;
      case "large":
        displayedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
        break;
      default:
        displayedCabins = cabins;
    }

    // تحقق إذا لم يكن هناك كبائن بعد التصفية
    if (!displayedCabins.length) {
      return (
        <div className="text-center py-8">
          <p className="text-lg text-gray-600">No cabins match your filter.</p>
        </div>
      );
    }

    return (
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
        {displayedCabins.map((cabin) => (
          <CabinCard cabin={cabin} key={cabin.id} />
        ))}
      </div>
    );
  } catch (error) {
    console.error("Error in CabinList:", error);
    return (
      <div className="text-center py-8">
        <p className="text-lg text-red-600">Error loading cabins. Please try again later.</p>
        <p className="text-sm text-gray-500 mt-2">{error.message}</p>
      </div>
    );
  }
}

export default CabinList;