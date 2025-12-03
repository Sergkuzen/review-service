'use client'

import {useState} from "react";
import {Container} from "@/shared/ui/container";
import {WaveIcon} from "@/shared/assets/icons";
import {SearchBar} from "@/entities/search";
import {SearchList} from "@/features/search";
import {SearchViewProps} from "../model/types";
import {ScanBarcode} from "@/features/scan-barcode";
import {Heading} from "@/shared/ui/typography";

export function SearchView({ name, defaultList }: SearchViewProps) {
  const [searchName, setSearchName] = useState<string | undefined>(name);
  const [typedStatus, setTypedStatus] = useState(!searchName);

  return (
    <Container>
      <div className="flex flex-col items-center gap-3 mb-6">
        <Heading as="h1" size="4xl" className="font-normal text-center">
          Поиск по запросу
        </Heading>
        <div className="flex justify-center">
          <WaveIcon className="w-[92px] md:w-[122px] h-auto" />
        </div>
        <SearchBar
          name={name}
          onChange={(e) => setSearchName(e.currentTarget.value)}
          changeTypedStatus={(status) => setTypedStatus(status)}
        />
        <ScanBarcode />
      </div>
      <div className="lg:mx-28">
        <SearchList
          defaultList={defaultList}
          searchName={searchName}
          typedStatus={typedStatus}
        />
      </div>
    </Container>
  )
}