import dynamic from "next/dynamic";
import type { InputProps } from "./input.props";

export const InputExample = dynamic<InputProps>(
  () => import("./input").then((mod) => mod.Input),
  {
    ssr: false
  },
);
