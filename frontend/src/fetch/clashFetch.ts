import { CLASH_URL } from "@/lib/apiEndpoints";

export async function fetchClash(token: string) {
  const res = await fetch(CLASH_URL, {
    headers: {
      Authorization: token,
    },
    next: {
      revalidate: 60 * 60,
      tags: ["dashboard"],
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch clash");
  }

  const response = await res.json();
  if (response?.data) {
    return response.data;
  }
  return [];
}

export async function fetchClashById(id: Number) {
  const res = await fetch(`${CLASH_URL}/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch clash");
  }

  const response = await res.json();
  if (response?.data) {
    return response.data;
  }
  return [];
}
