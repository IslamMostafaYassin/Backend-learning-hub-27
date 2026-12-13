//1- Types & Variables

type ItemID = number | string;
type ItemCategory = "electronics" | "books" | "personal";
enum ItemStatus {
  Lost,
  found,
  returned,
}

//type inference:
let num1 = 1;

//explicit type:
let num2: number;

//2- Interfaces & Objects

interface LostItem {
  id: ItemID;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}

let item1: LostItem = {
  id: 123,
  name: "iphone 13",
  category: "electronics",
  status: ItemStatus.Lost,
  description: "I lost it at campus",
  reportedAt: new Date(),
};

let item2: LostItem = {
  id: 456,
  name: "Caroline",
  category: "books",
  status: ItemStatus.Lost,
  description: "I lost it on my way out of class",
  reportedAt: new Date(),
};

// 3.Functions

function reportItem(
  name: string,
  category: ItemCategory,
  id: ItemID,
  status: ItemStatus = ItemStatus.Lost,
): LostItem {
  let reportedItem: LostItem = {
    id,
    name,
    category,
    status,
    reportedAt: new Date(),
  };
  return reportedItem;
}

function findItem(items: LostItem[], id: ItemID): LostItem | undefined {
  const item = items.find((item) => {
    return item.id === id;
  });
  return item;
}

// 4. Arrays & Tuples

const reportedItems: LostItem[] = [item1, item2];

type itemLocation = [buildingName: string, roomNumber: number];

const firstLocation: itemLocation = ["Building 1", 32];

const firstItem = findItem(reportedItems, 123);

if (firstItem) {
  console.log(
    `item with id ${firstItem.id} was found in ${firstLocation[0]}, in room ${firstLocation[1]}`,
  );
}

// 5. Union Types & Type Narrowing

function printItemId(id: ItemID) {
  if (typeof id == "string") {
    console.log(`string id is ${id}`);
  } else if (typeof id == "number") {
    console.log(`number id is ${id}`);
  }
}

// 6. Generics

function wrapInResponse<T>(data: T) {
  return { success: true, data };
}

const anotherLostItem = wrapInResponse(item1);
const anotherLostItemList = wrapInResponse(reportedItems);

// 7. Utility Types

function updateItem(item: LostItem, updates: Partial<LostItem>) {
  return { ...item, ...updates };
}

// 8. Classes & Access Modifiers

class RescueTeam {
  readonly teamName: string;
  private reportedItems: LostItem[];

  constructor(teamName: string, reportedItems: LostItem[] = []) {
    this.teamName = teamName;
    this.reportedItems = reportedItems;
  }

  addLostItem(item: LostItem) {
    this.reportedItems.push(item);
  }

  displayReportedItems() {
    this.reportedItems.forEach((item) =>
      console.log(
        `Name: ${item.name}, Category: ${item.category}, Status: ${item.status}`,
      ),
    );
  }
}
