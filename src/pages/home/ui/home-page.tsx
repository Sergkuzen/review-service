import type {Metadata} from "next";
import {HomeView} from "./home-view";
import {getLatestApprovedReviews} from "@/entities/review";

export const metadata: Metadata = {
  title: "Home Page",
}

export async function HomePage() {
  const lastProductReviewsList = await getLatestApprovedReviews()
  return <HomeView lastProductReviewsList={lastProductReviewsList} />
}