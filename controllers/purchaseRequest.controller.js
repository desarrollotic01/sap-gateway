const sapService = require("../services/sap.service");

const createPurchaseRequest = async (req, res) => {
  try {
    const {
      requiredDate,
      department,
      comments,
      docCurrency,
      docRate,
      lineas,
    } = req.body;

    const payloadSAP = {
      DocDate: requiredDate,
      RequiredDate: requiredDate,
      DocDueDate: requiredDate,
      Requester: req.body.requester || "manager",
      Department: department,
      Comments: comments,
      DocCurrency: docCurrency,
      DocRate: docRate,

      DocumentLines: lineas.map((l) => ({
        ItemCode: l.itemCode,
        Quantity: l.quantity,
        WarehouseCode: l.warehouseCode,
      })),
    };

    const response = await sapService.post(
      "PurchaseRequests",
      payloadSAP
    );

    res.status(201).json({
      docEntry: response.data.DocEntry,
      docNum: response.data.DocNum,
    });
  } catch (error) {
    console.error("SAP ERROR:", error.response?.data || error.message);

    res.status(500).json({
      error: error.response?.data || "Error SAP",
    });
  }
};

module.exports = {
  createPurchaseRequest,
};
