
    module.exports = function (app) {
        const modelName = "invoices";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            customerId: { type: Schema.Types.ObjectId, ref: "customers", comment: "CustomerID, dropdown, false, true, true, true, true, true, true, customers, customers, one-to-one, firstName," },
vehicleId: { type: Schema.Types.ObjectId, ref: "vehicles", comment: "VehicleID, dropdown, false, true, true, true, true, true, true, vehicles, vehicles, one-to-one, licensePlate," },
serviceDate: { type: Date, comment: "ServiceDate, p_date, false, true, true, true, true, true, true, , , , ," },
totalAmount: { type: Number, max: 99999999, comment: "TotalAmount, currency, false, true, true, true, true, true, true, , , , ," },
paymentStatus: { type: Boolean, required: false, comment: "PaymentStatus, tick, false, true, true, true, true, true, true, , , , ," },
paymentMethod: { type: Schema.Types.ObjectId, ref: "paymentmethods", comment: "PaymentMethod, dropdown, false, true, true, true, true, true, true, paymentmethods, paymentmethods, one-to-one, methodName," },
notes: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Notes, inputTextarea, false, true, true, true, true, true, true, , , , ," },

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