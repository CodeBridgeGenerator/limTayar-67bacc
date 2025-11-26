const assert = require("assert");
const app = require("../../src/app");

describe("invoices service", () => {
  let thisService;
  let invoiceCreated;

  beforeEach(async () => {
    thisService = await app.service("invoices");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (invoices)");
  });

  describe("#create", () => {
    const options = {"customerId":"aasdfasdfasdfadsfadfa","vehicleId":"aasdfasdfasdfadsfadfa","serviceDate":1764144262980,"totalAmount":23,"paymentStatus":true,"paymentMethod":"aasdfasdfasdfadsfadfa","notes":"new value"};

    beforeEach(async () => {
      invoiceCreated = await thisService.create(options);
    });

    it("should create a new invoice", () => {
      assert.strictEqual(invoiceCreated.customerId, options.customerId);
assert.strictEqual(invoiceCreated.vehicleId, options.vehicleId);
assert.strictEqual(invoiceCreated.serviceDate, options.serviceDate);
assert.strictEqual(invoiceCreated.totalAmount, options.totalAmount);
assert.strictEqual(invoiceCreated.paymentStatus, options.paymentStatus);
assert.strictEqual(invoiceCreated.paymentMethod, options.paymentMethod);
assert.strictEqual(invoiceCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a invoice by ID", async () => {
      const retrieved = await thisService.get(invoiceCreated._id);
      assert.strictEqual(retrieved._id, invoiceCreated._id);
    });
  });

  describe("#update", () => {
    let invoiceUpdated;
    const options = {"customerId":"345345345345345345345","vehicleId":"345345345345345345345","serviceDate":null,"totalAmount":100,"paymentStatus":false,"paymentMethod":"345345345345345345345","notes":"updated value"};

    beforeEach(async () => {
      invoiceUpdated = await thisService.update(invoiceCreated._id, options);
    });

    it("should update an existing invoice ", async () => {
      assert.strictEqual(invoiceUpdated.customerId, options.customerId);
assert.strictEqual(invoiceUpdated.vehicleId, options.vehicleId);
assert.strictEqual(invoiceUpdated.serviceDate, options.serviceDate);
assert.strictEqual(invoiceUpdated.totalAmount, options.totalAmount);
assert.strictEqual(invoiceUpdated.paymentStatus, options.paymentStatus);
assert.strictEqual(invoiceUpdated.paymentMethod, options.paymentMethod);
assert.strictEqual(invoiceUpdated.notes, options.notes);
    });
  });

  describe("#delete", () => {
  let invoiceDeleted;
    beforeEach(async () => {
      invoiceDeleted = await thisService.remove(invoiceCreated._id);
    });

    it("should delete a invoice", async () => {
      assert.strictEqual(invoiceDeleted._id, invoiceCreated._id);
    });
  });
});