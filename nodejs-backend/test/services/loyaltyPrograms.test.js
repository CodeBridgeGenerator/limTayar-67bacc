const assert = require("assert");
const app = require("../../src/app");

describe("loyaltyPrograms service", () => {
  let thisService;
  let loyaltyProgramCreated;

  beforeEach(async () => {
    thisService = await app.service("loyaltyPrograms");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (loyaltyPrograms)");
  });

  describe("#create", () => {
    const options = {"partId":23,"partName":"new value","description":"new value","quantityInStock":23,"price":23,"supplierId":23};

    beforeEach(async () => {
      loyaltyProgramCreated = await thisService.create(options);
    });

    it("should create a new loyaltyProgram", () => {
      assert.strictEqual(loyaltyProgramCreated.partId, options.partId);
assert.strictEqual(loyaltyProgramCreated.partName, options.partName);
assert.strictEqual(loyaltyProgramCreated.description, options.description);
assert.strictEqual(loyaltyProgramCreated.quantityInStock, options.quantityInStock);
assert.strictEqual(loyaltyProgramCreated.price, options.price);
assert.strictEqual(loyaltyProgramCreated.supplierId, options.supplierId);
    });
  });

  describe("#get", () => {
    it("should retrieve a loyaltyProgram by ID", async () => {
      const retrieved = await thisService.get(loyaltyProgramCreated._id);
      assert.strictEqual(retrieved._id, loyaltyProgramCreated._id);
    });
  });

  describe("#update", () => {
    let loyaltyProgramUpdated;
    const options = {"partId":100,"partName":"updated value","description":"updated value","quantityInStock":100,"price":100,"supplierId":100};

    beforeEach(async () => {
      loyaltyProgramUpdated = await thisService.update(loyaltyProgramCreated._id, options);
    });

    it("should update an existing loyaltyProgram ", async () => {
      assert.strictEqual(loyaltyProgramUpdated.partId, options.partId);
assert.strictEqual(loyaltyProgramUpdated.partName, options.partName);
assert.strictEqual(loyaltyProgramUpdated.description, options.description);
assert.strictEqual(loyaltyProgramUpdated.quantityInStock, options.quantityInStock);
assert.strictEqual(loyaltyProgramUpdated.price, options.price);
assert.strictEqual(loyaltyProgramUpdated.supplierId, options.supplierId);
    });
  });

  describe("#delete", () => {
  let loyaltyProgramDeleted;
    beforeEach(async () => {
      loyaltyProgramDeleted = await thisService.remove(loyaltyProgramCreated._id);
    });

    it("should delete a loyaltyProgram", async () => {
      assert.strictEqual(loyaltyProgramDeleted._id, loyaltyProgramCreated._id);
    });
  });
});