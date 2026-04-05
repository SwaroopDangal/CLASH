import Navbar from "@/components/base/Navbar";
import Clashing from "@/components/clash/Clashing";
import { fetchClashById } from "@/fetch/clashFetch";

const page = async ({ params }: { params: { id: string } }) => {
  const clash: clashType | null = await fetchClashById(Number(params.id));

  return (
    <div className="container">
      <Navbar />
      <div className="mt-4">
        <h1 className="text-2xl lg:text-4xl font-extrabold">{clash?.title}</h1>
        <p className="text-lg">{clash?.description}</p>
      </div>
      {clash && <Clashing clash={clash!} />}
    </div>
  );
};

export default page;
