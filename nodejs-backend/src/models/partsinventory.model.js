
    module.exports = function (app) {
        const modelName = "partsinventory";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            partName: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "PartName, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Description, inputTextarea, false, true, true, true, true, true, true, , , , ," },
quantityInStock: { type: Number, max: 99999999, comment: "QuantityInStock, p_number, false, true, true, true, true, true, true, , , , ," },
price: { type: Number, max: 99999999, comment: "Price, currency, false, true, true, true, true, true, true, , , , ," },
supplierId: { type: Schema.Types.ObjectId, ref: "suppliers", comment: "SupplierID, dropdown, false, true, true, true, true, true, true, suppliers, suppliers, one-to-one, supplierName," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true }
          },
          {
            timestamps: true
        });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };