import {DivProps, HeadingProps, ParagraphProps, SpanProps} from "./typography.props";
import {TypographyBase} from "./typography.base";

export function Heading(props: HeadingProps) {
  return <TypographyBase {...props} />;
}

export function Paragraph(props: ParagraphProps) {
  return <TypographyBase {...props} as="p" />;
}

export function TextInline(props: SpanProps) {
  return <TypographyBase {...props} as="span" />;
}
export const Span = TextInline

export function TextBlock(props: DivProps) {
  return <TypographyBase {...props} as="div" />;
}
