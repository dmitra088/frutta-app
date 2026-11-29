export type EventType = {
  id: string;
  name: string;
  packageCount: number;
};

export type EventCollection = {
  id: string;
  typeId: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
};

export type EventPackage = {
  id: string;
  typeId: string;
  name: string;
  caption: string;
  imageUrl: string | null;
};

export type EventItem = {
  id: string;
  packageId: string;
  name: string;
  summary: string;
  servesLabel: string;
  startingPrice: number;
  description: string;
  imageUrl: string | null;
  shareUrl: string;
};

export type EventEnquiry = {
  id: string;
  itemId: string;
  createdAt: string;
};
