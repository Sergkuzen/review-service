export interface DynamicPageProps<
  K extends string = string,
  V = string | string[] | undefined,
  Q extends Record<string, string | string[] | undefined> = Record<string, string | string[] | undefined>
> {
  params: Promise<{ [P in K]: V }>;
  searchParams: Promise<Q>;
}