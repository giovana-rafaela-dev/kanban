"use client";

import React, { useState } from "react";
import { faker } from "@faker-js/faker";
import { SearchIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  KanbanBoard,
  KanbanCard,
  KanbanCards,
  KanbanHeader,
  KanbanProvider,
} from "@/components/ui/shadcn-io/kanban";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const columns = [
  { id: faker.string.uuid(), name: "Planned", color: "#6B7280" },
  { id: faker.string.uuid(), name: "In Progress", color: "#F59E0B" },
  { id: faker.string.uuid(), name: "Done", color: "#10B981" },
];

const users = Array.from({ length: 4 }).map(() => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  image: faker.image.avatar(),
}));

const exampleFeatures = Array.from({ length: 20 }).map(() => ({
  id: faker.string.uuid(),
  name: capitalize(faker.company.buzzPhrase()),
  startAt: faker.date.past({ years: 0.5, refDate: new Date() }),
  endAt: faker.date.future({ years: 0.5, refDate: new Date() }),
  column: faker.helpers.arrayElement(columns).id,
  owner: faker.helpers.arrayElement(users),
}));

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

const Kanban = () => {
  const [features, setFeatures] = useState(exampleFeatures);

  return (
    <div className="w-full flex flex-col bg-[#F4F7FF]">
      <div className="flex flex-row p-4 w-full justify-between pt-6">
        <h1 className="text-black text-xl reddit-sans font-semibold">
          Dashboard
        </h1>
        <div className="relative w-full max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Pesquisar..."
            className="pl-10 border-fuchsia-950"
          />
        </div>
      </div>

      <KanbanProvider
        columns={columns}
        data={features}
        onDataChange={setFeatures}
      >
        {(column) => (
          <KanbanBoard id={column.id} key={column.id} className="bg-white">
            <div className="flex"></div>
            <KanbanHeader className="bg-[#1F005A] flex justify-between items-center px-2 py-1 ">
              <div className="flex items-center gap-2">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: column.color }}
                />
                <span className="text-white">{column.name}</span>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    className="text-white cursor-pointer"
                    variant="outline"
                  >
                    +
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Novo Card..</DropdownMenuItem>
                  <DropdownMenuItem>Nova Coluna..</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </KanbanHeader>

            <KanbanCards
              id={column.id}
              className="kanban-scroll max-h-[80vh] overflow-y-auto"
            >
              {(feature) => (
                <KanbanCard
                  key={feature.id}
                  id={feature.id}
                  name={feature.name}
                  column={column.id}
                  className="bg-white shadow-xl"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <p className="m-0 flex-1 font-medium text-sm">
                        {feature.name}
                      </p>
                    </div>
                    {feature.owner && (
                      <Avatar className="h-4 w-4 shrink-0">
                        <AvatarImage src={feature.owner.image} />
                        <AvatarFallback>
                          {feature.owner.name?.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                  <p className="m-0 text-muted-foreground text-xs">
                    {shortDateFormatter.format(feature.startAt)} -{" "}
                    {dateFormatter.format(feature.endAt)}
                  </p>
                </KanbanCard>
              )}
            </KanbanCards>
          </KanbanBoard>
        )}
      </KanbanProvider>
    </div>
  );
};

export default Kanban;
