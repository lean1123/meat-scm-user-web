import type { AssetTraceResponse } from "../types/traceability";

export const traceabilityData: AssetTraceResponse = {
  assetID: "UNIT-TB-001-1",
  parentAssetIDs: ["PROD-BATCH-TB-001-AT-RETAILER"],
  productName: "Thịt ba rọi sạch 500g",
  status: "SOLD",
  originalQuantity: {
    unit: "khay",
    value: 1,
  },
  currentQuantity: {
    unit: "khay",
    value: 1,
  },
  fullHistory: [
    {
      type: "FARMING",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:24Z",
      txID: "1ee607755b7b6320d7d4849b161a562eaf5f2b73caf6e74adfdc9c34659699a5",
      details: {
        certificates: [
          {
            mimeType: "application/pdf",
            s3Bucket: "my-certs",
            s3Key: "kiemdich/KD-123.pdf",
          },
        ],
        facilityName: "Trang trại Xanh 01",
        farmOrgName: "Nông trại Xanh",
        fertilizers: null,
        harvestDate: "2025-08-25",
        pesticides: ["Không sử dụng"],
        sowingDate: "",
      },
    },
    {
      type: "ALLOCATED_FOR_SHIPMENT",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:39Z",
      txID: "0137d80c22be7bfee776fc9a8724c8d91ca7a1e54bb176235d392d16df5c17f5",
      details: {
        quantity: {
          unit: "con",
          value: 20,
        },
        shipmentID: "SHIP-001",
      },
    },
    {
      type: "SHIPPING_STARTED",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:45Z",
      txID: "b3fd7f48d1ceff1ea069f187375f93fc56715a18249ab94c36116c22939967e6",
      details: {
        shipmentID: "SHIP-001",
      },
    },
    {
      type: "RECEIVING",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:49Z",
      txID: "1601d101a032c7da3f726b00706710c540d2faeffe87ab60ca5ec1e26a71de97",
      details: {
        quantityReceived: {
          unit: "con",
          value: 20,
        },
        receivedFacility: "PROCESSOR-S-01",
        shipmentID: "SHIP-001",
      },
    },
    {
      type: "PROCESSING",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:54Z",
      txID: "bee8d29d8915cda3f475adb3bf13d565fafb51a4adb1d2246dcf8812a7188e13",
      details: {
        certificates: null,
        facilityName: "Nhà máy Sạch 01",
        processorOrgName: "Nhà máy Sạch",
        steps: [
          {
            name: "Pha lóc",
            technique: "",
            timestamp: "2025-08-26T09:00:00Z",
          },
        ],
      },
    },
    {
      type: "CREATED_FROM_PROCESSING",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:40:54Z",
      txID: "bee8d29d8915cda3f475adb3bf13d565fafb51a4adb1d2246dcf8812a7188e13",
      details: "Created from parent batch FARM-BATCH-001-AT-PROCESSOR",
    },
    {
      type: "ALLOCATED_FOR_SHIPMENT",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:02Z",
      txID: "000fd3cfa0e1d257f5b40a18ccfa0dc01641eee3e0787034fa7b743ef473aa6c",
      details: {
        quantity: {
          unit: "khay",
          value: 60,
        },
        shipmentID: "SHIP-002",
      },
    },
    {
      type: "ALLOCATED_FOR_SHIPMENT",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:06Z",
      txID: "d5740df47b5f01a71a89c4d5e60405bf15bd6a80dfd8e09aa4f5f10f98409319",
      details: {
        quantity: {
          unit: "khay",
          value: 40,
        },
        shipmentID: "SHIP-002",
      },
    },
    {
      type: "SHIPPING_STARTED",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:10Z",
      txID: "b9783ec879ac84e81a287e5c73d036eb8127c0694a7536aa404cb3379cb7bc8a",
      details: {
        shipmentID: "SHIP-002",
      },
    },
    {
      type: "RECEIVING",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:24Z",
      txID: "229787115fa0e46e2f897800f9ea71c7411e459ee9eebed290c64a1cab33cdf8",
      details: {
        quantityReceived: {
          unit: "khay",
          value: 40,
        },
        receivedFacility: "RETAILER-AT-01",
        shipmentID: "SHIP-002",
      },
    },
    {
      type: "STORAGE_UPDATE",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:27Z",
      txID: "5c0cb36d4102a0099ff5bade9b9af584866408ebfc42d0599f9e642892110560",
      details: {
        facilityName: "Cửa hàng An Toàn 01",
        note: "Lưu tại kho lạnh - Tủ đông số 2",
        ownerOrgName: "Siêu thị An Toàn",
      },
    },
    {
      type: "CREATED_AS_UNIT",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:31Z",
      txID: "d4a84e49bf73a6127291c807b208fd3419ac5edd60465205484d03f370a7355c",
      details: "Split from product batch PROD-BATCH-TB-001-AT-RETAILER",
    },
    {
      type: "SPLIT_INTO_UNITS",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:31Z",
      txID: "d4a84e49bf73a6127291c807b208fd3419ac5edd60465205484d03f370a7355c",
      details: {
        unitCount: 40,
        unitIDPrefix: "UNIT-TB-001-",
      },
    },
    {
      type: "STORAGE_UPDATE",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:35Z",
      txID: "0dc7728777af8a53e7fbe6f4a6b28749b153b6143370d53901a3aba917a2076c",
      details: {
        facilityName: "Cửa hàng An Toàn 01",
        locationInStore: "Tủ mát A, kệ số 3",
        note: "Kiểm tra nhiệt độ lúc 14h00",
        ownerOrgName: "Siêu thị An Toàn",
        temperature: "3°C",
      },
    },
    {
      type: "SOLD",
      actorMSP: "MeatSupplyOrgMSP",
      timestamp: "2025-08-31T04:41:41Z",
      txID: "1684c94afc4c01129bc4eb0a975e1581c163d175e59066955f6794d203ba8ac3",
      details: {
        facilityName: "Cửa hàng An Toàn 01",
        retailerOrgName: "Siêu thị An Toàn",
        saleTimestamp: "2025-08-28T19:00:00Z",
      },
    },
  ],
};
