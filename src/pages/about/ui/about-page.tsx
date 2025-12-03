import type {Metadata} from "next";
import {Container} from "@/shared/ui/container";
import {Heading, Paragraph} from "@/shared/ui/typography";
import {Card} from "@/shared/ui/card";

export const metadata: Metadata = {
  title: "About Page",
}

export function AboutPage() {
  return (
    <Container>
      <Heading as="h1" className="mb-3">О сервисе</Heading>
      <Card className="flex flex-col gap-2">
        <Paragraph size="lg">
          Наш сервис создан для того, чтобы делать поиск мнений и отзывов максимально простым и удобным. Здесь вы можете
          быстро найти реальные отзывы о любых товарах, фильмах, играх и многом другом — от популярных гаджетов до редких нишевых продуктов.
        </Paragraph>
        <Paragraph size="lg">
          Мы собираем информацию со всего интернета и представляем её в удобном формате: вы сразу видите, что говорят
          реальные люди, без долгого поиска и фильтрации. Наш сервис помогает принимать решения осознанно — будь то покупка, выбор фильма для вечера или планирование досуга.
        </Paragraph>
        <Paragraph size="lg">
          Мы ценим честность и прозрачность: все отзывы проверяются на подлинность, чтобы вы могли доверять информации, которую получаете.
        </Paragraph>
        <Paragraph size="lg">
          Присоединяйтесь к сообществу пользователей, которые ценят время и предпочитают делать выбор на основе реальных мнений. С нашим сервисом это просто, удобно и надежно.
        </Paragraph>
      </Card>
    </Container>
  )
}