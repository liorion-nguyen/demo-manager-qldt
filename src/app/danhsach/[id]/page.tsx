"use client";

import DetailPageContent from "@/features/listing/detail-page-content";
import { useParams } from "next/navigation";

export default function Page() {
  const { id } = useParams<{ id: string }>();

  return <DetailPageContent id={id} />;
}

