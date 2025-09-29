export type Quantity = {
  unit: string;
  value: number;
};

export type Certificate = {
  mimeType: string;
  s3Bucket: string;
  s3Key: string;
};

// Chi tiết cho sự kiện FARMING
export type FarmingDetails = {
  certificates: Certificate[];
  facilityName: string;
  farmOrgName: string;
  fertilizers: string | null;
  harvestDate: string;
  pesticides: string[];
  sowingDate: string;
};

// Chi tiết cho sự kiện ALLOCATED_FOR_SHIPMENT
export type AllocatedForShipmentDetails = {
  quantity: Quantity;
  shipmentID: string;
};

// Chi tiết cho sự kiện SHIPPING_STARTED
export type ShippingStartedDetails = {
  shipmentID: string;
};

// Chi tiết cho sự kiện RECEIVING
export type ReceivingDetails = {
  quantityReceived: Quantity;
  receivedFacility: string;
  shipmentID: string;
};

// Chi tiết cho sự kiện PROCESSING
export type ProcessingStep = {
  name: string;
  technique: string;
  timestamp: string;
};
export type ProcessingDetails = {
  certificates: Certificate[] | null;
  facilityName: string;
  processorOrgName: string;
  steps: ProcessingStep[];
};

// Chi tiết cho CREATED_FROM_PROCESSING hoặc CREATED_AS_UNIT
export type CreatedDetails = string;

// Chi tiết cho SPLIT_INTO_UNITS
export type SplitIntoUnitsDetails = {
  unitCount: number;
  unitIDPrefix: string;
};

// Chi tiết cho STORAGE_UPDATE
export type StorageUpdateDetails = {
  facilityName: string;
  note?: string;
  ownerOrgName: string;
  locationInStore?: string;
  temperature?: string;
};

// Chi tiết cho SOLD
export type SoldDetails = {
  facilityName: string;
  retailerOrgName: string;
  saleTimestamp: string;
};

// Union type cho details trong history
export type HistoryDetails =
  | FarmingDetails
  | AllocatedForShipmentDetails
  | ShippingStartedDetails
  | ReceivingDetails
  | ProcessingDetails
  | CreatedDetails
  | SplitIntoUnitsDetails
  | StorageUpdateDetails
  | SoldDetails;

// History item
export type HistoryItem = {
  type: string;
  actorMSP: string;
  timestamp: string;
  txID: string;
  details: HistoryDetails;
};

// Main response type
export type AssetTraceResponse = {
  assetID: string;
  parentAssetIDs: string[];
  productName: string;
  status: string;
  originalQuantity: Quantity;
  currentQuantity: Quantity;
  fullHistory: HistoryItem[];
};
