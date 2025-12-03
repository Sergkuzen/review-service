import type {Metadata} from "next";
import {DynamicPageProps} from "@/shared/types/app";
import {ProductView} from "./product-view";
import {getProductById} from "@/entities/product";
import {notFound} from "next/navigation";

export async function generateMetadata({ params }: DynamicPageProps<'id', string>): Promise<Metadata> {
  const { id } = await params
  const product = await getProductById(id)
  const productName = product.name.toLowerCase()
  const keywords = `отзывы, покупки с умом, честные отзывы на ${productName}, ${productName.split(" ").join(", ")}, поиск лучшего товара, цена, качество`
  return {
    title: product.name,
    description: 'Отзывы на товар ' + product.name,
    keywords: keywords,
  }
}

export async function ProductPage({ params }: DynamicPageProps<'id', string>) {
  const { id } = await params

  try {
    const product = await getProductById(id);
    return <ProductView product={product} />;
  } catch (err) {
    notFound();
  }
}