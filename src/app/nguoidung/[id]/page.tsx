"use client";

import UserDetailPageContent from "@/features/users/user-detail-page-content";
import { useParams } from "next/navigation";

export default function UserDetailPage() {
  const params = useParams<{ id: string }>();

  return <UserDetailPageContent id={params.id} />;
}

