import type {Metadata} from "next";
import {Container} from "@/shared/ui/container";
import {Heading, Paragraph} from "@/shared/ui/typography";
import {Card} from "@/shared/ui/card";

export const metadata: Metadata = {
  title: "Contacts Page",
}

export function ContactsPage() {
  return (
    <Container>
      <Heading as="h1" className="mb-3">Контакты</Heading>
      <Card>
        <Paragraph size="lg">
          Тут контакты
        </Paragraph>
      </Card>
    </Container>
  )
}