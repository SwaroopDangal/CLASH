import {
  authOptions,
  CustomSession,
} from "@/app/api/auth/[...nextauth]/options";
import Navbar from "@/components/base/Navbar";
import AddClashItems from "@/components/clash/AddClashItems";
import ViewClashItems from "@/components/clash/ViewClashItems";
import { fetchClashById } from "@/fetch/clashFetch";
import { getServerSession } from "next-auth";
import React from "react";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const session: CustomSession | null = await getServerSession(authOptions);

  const resolvedParams = await params;
  const clash: clashType | null = await fetchClashById(
    Number(resolvedParams.id),
  );

  return (
    <div className="container">
      <Navbar />
      <div className="mt-4">
        <h1 className="text-2xl lg:text-4xl font-extrabold">{clash?.title}</h1>
        <p className="text-lg">{clash?.description}</p>
      </div>
      {clash?.clashItems && clash?.clashItems.length > 0 && (
        <ViewClashItems clash={clash} />
      )}
      <AddClashItems token={session?.user?.token!} clashId={params.id} />
    </div>
  );
};

export default page;
